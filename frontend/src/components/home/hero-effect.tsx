"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GPUComputationRenderer, type Variable } from "three/examples/jsm/misc/GPUComputationRenderer.js";
import styles from "@/components/home/home.module.css";

/*
 * GPGPU simulation and velocity-reactive bloom are adapted from the modern
 * Codrops "Dreamy Particle Effect" workflow by Dominik Fojcik (2024).
 * https://tympanus.net/codrops/2024/12/19/crafting-a-dreamy-particle-effect-with-three-js-and-gpgpu/
 */

const positionFragmentShader = /* glsl */ `
  uniform float uDelta;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec3 position = texture2D(texturePosition, uv).xyz;
    vec3 velocity = texture2D(textureVelocity, uv).xyz;
    gl_FragColor = vec4(position + velocity * uDelta, 1.0);
  }
`;

const pointerFieldShader = /* glsl */ `
  float pointerContourOffset(vec2 pointerDelta, float time) {
    vec2 safePointerDelta = pointerDelta + vec2(0.0001, -0.0001);
    float pointerAngle = atan(safePointerDelta.y, safePointerDelta.x);
    return (sin(pointerAngle * 3.0 + time * 0.24) * 14.0
      + sin(pointerAngle * 5.0 - time * 0.17) * 8.0
      + sin(pointerAngle * 7.0 + time * 0.11 + 1.2) * 4.0)
      * smoothstep(0.0, 90.0, length(pointerDelta));
  }

  float pointerFieldInfluence(
    vec2 pointerDelta,
    float time,
    float strength
  ) {
    float pointerDistance = length(pointerDelta);
    float contourOffset = pointerContourOffset(pointerDelta, time);
    float organicDistance = pointerDistance - contourOffset;
    float crestRadius = 175.0 + sin(time * 0.43) * 14.0
      + sin(time * 0.27 + 1.2) * 8.0;
    float crest = smoothstep(crestRadius - 100.0, crestRadius, organicDistance)
      * (1.0 - smoothstep(crestRadius, crestRadius + 130.0, organicDistance));
    float envelope = 1.0 - smoothstep(54.0, 355.0, organicDistance);
    return envelope * (0.78 + crest * 0.52) * strength;
  }

  vec3 pointerVolumeWave(vec2 localPoint, float time) {
    float radius = length(localPoint);
    vec2 safeLocalPoint = localPoint + vec2(0.0001, -0.0001);
    float organicRadius = max(
      0.0,
      radius - pointerContourOffset(localPoint, time)
    );
    float normalizedRadius = clamp(organicRadius / 355.0, 0.0, 1.0);
    float phase = normalizedRadius * 6.2831853 - time * 0.52
      + sin(time * 0.23) * 0.24;
    float height = sin(phase);
    float slope = cos(phase);
    vec2 radialDirection = normalize(safeLocalPoint);
    float centerEase = smoothstep(0.0, 0.14, normalizedRadius);
    vec2 lateral = radialDirection * slope * centerEase * 0.58;
    return vec3(lateral, height);
  }

`;

const velocityFragmentShader = /* glsl */ `
  uniform sampler2D uFieldPosition;
  uniform sampler2D uTargetPosition;
  uniform vec3 uMouse;
  uniform float uPointerStrength;
  uniform float uMorph;
  uniform float uReturnStrength;
  uniform float uTime;
  uniform float uDelta;

  ${pointerFieldShader}

  float hash21(vec2 point) {
    point = fract(point * vec2(123.34, 456.21));
    point += dot(point, point + 45.32);
    return fract(point.x * point.y);
  }

  float valueNoise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    local = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
    float a = hash21(cell);
    float b = hash21(cell + vec2(1.0, 0.0));
    float c = hash21(cell + vec2(0.0, 1.0));
    float d = hash21(cell + vec2(1.0, 1.0));
    return mix(mix(a, b, local.x), mix(c, d, local.x), local.y);
  }

  float movingLocalField(vec2 point, float time) {
    vec2 scaledPoint = point * 0.0031;
    float activity = 0.0;
    for (int index = 0; index < 3; index++) {
      float fieldIndex = float(index);
      float angle = fieldIndex * 2.0943951
        + sin(time * 0.12 + fieldIndex * 1.91) * 0.38;
      vec2 center = vec2(
        cos(angle) * 1.25,
        sin(angle) * 0.95
      );
      center += vec2(
        sin(time * 0.09 + fieldIndex * 2.17),
        cos(time * 0.075 + fieldIndex * 1.63)
      ) * 0.32;
      vec2 delta = (scaledPoint - center) * vec2(0.92, 1.08);
      activity += (1.0 - activity) * exp(-dot(delta, delta) * 2.2);
    }
    return smoothstep(0.16, 0.82, activity);
  }

  vec3 flowingSurface(vec3 base, float seed, float time) {
    float x = base.x;
    float y = base.y;
    float flowTime = time * 0.9;
    float localField = sin(x * 0.0013 + y * 0.0011) * 0.5 + 0.5;
    float breatheA = sin(flowTime * 0.84 + localField * 2.4 + seed * 0.35);
    float breatheB = cos(flowTime * 0.68 + localField * 1.7 - seed * 0.28);
    float structuralA = sin(
      x * 0.0042 + flowTime * 0.22 + breatheA * 0.9
    ) * cos(
      y * 0.0048 - flowTime * 0.18 + breatheB * 0.8
    );
    float structuralB = cos(
      (x + y) * 0.0034 - flowTime * 0.16 + breatheB * 0.72
    ) * sin(
      (x - y) * 0.003 + flowTime * 0.14 + breatheA * 0.68
    );
    float structuralC = sin(
      y * 0.0062 + flowTime * 0.2 + localField * 2.1 + breatheA * 0.55
    );
    float structuralD = cos(
      x * 0.0057 - flowTime * 0.17 - localField * 1.8 + breatheB * 0.52
    );
    float localActivity = mix(
      0.38,
      1.4,
      movingLocalField(base.xy, time)
    );
    vec2 noiseCoordinate = base.xy * 0.0045
      + vec2(flowTime * 0.035, -flowTime * 0.027);
    float noiseA = valueNoise(noiseCoordinate);
    float noiseB = valueNoise(
      noiseCoordinate * 1.37 + vec2(13.7, 5.1)
    );
    float noiseGain = mix(0.86, 1.14, noiseA);
    vec2 noiseDrift = (vec2(noiseA, noiseB) - 0.5) * 10.2;
    float driftX = structuralC * 10.8
      + structuralA * 20.2
      + structuralB * 10.8;
    float driftY = structuralD * 9.4
      - structuralA * 13.4
      + structuralB * 17.5;
    float depthDrift = sin(
      x * 0.0012 + y * 0.0011 + breatheA * 0.85
    ) * 30.0 + structuralB * 13.0 + breatheB * 7.0;

    return base + vec3(
      driftX * localActivity * noiseGain + noiseDrift.x,
      driftY * localActivity * noiseGain + noiseDrift.y,
      depthDrift * mix(0.72, 1.16, localActivity)
        + (noiseA - noiseB) * 8.0
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec3 position = texture2D(texturePosition, uv).xyz;
    vec4 velocitySample = texture2D(textureVelocity, uv);
    vec3 velocity = velocitySample.xyz;
    vec3 fieldPosition = texture2D(uFieldPosition, uv).xyz;
    vec4 targetSample = texture2D(uTargetPosition, uv);
    vec3 targetPosition = targetSample.xyz;

    float captureRank = texture2D(uFieldPosition, uv).w;
    float flowPhase = dot(uv, vec2(0.63, 0.37));
    float gatherMask = 1.0 - step(0.7, captureRank);
    float captureStart = captureRank * 0.55;
    float localMorph = smoothstep(
      captureStart,
      min(0.84, captureStart + 0.14),
      uMorph
    ) * gatherMask;
    vec3 animatedField = flowingSurface(fieldPosition, flowPhase, uTime * (1.2 / 0.85));
    float individualSeed = fract(
      sin(dot(uv, vec2(41.7, 289.1))) * 43758.5453
    );
    float individualPhase = uTime * (0.52 + individualSeed * 0.32)
      + individualSeed * 6.2831853;
    vec2 individualDirection = vec2(
      cos(individualSeed * 6.2831853),
      sin(individualSeed * 6.2831853)
    );
    vec2 individualTangent = vec2(
      -individualDirection.y,
      individualDirection.x
    );
    float individualStrength = mix(2.7, 6.1, individualSeed)
      * (1.0 - localMorph * 0.68);
    animatedField.xy += (
      individualDirection * sin(individualPhase)
      + individualTangent * cos(individualPhase * 0.73) * 0.42
    ) * individualStrength;
    animatedField.z += cos(individualPhase * 0.61)
      * individualStrength
      * 0.72;
    vec3 ambientOffset = animatedField - fieldPosition;
    vec3 mouseDelta = position - uMouse;
    float mouseInfluence = pointerFieldInfluence(
      mouseDelta.xy,
      uTime,
      uPointerStrength
    );
    // Keep a short local response in the unused velocity channel; no extra pass.
    mouseInfluence = mix(velocitySample.w, mouseInfluence, 1.0 - pow(0.82, uDelta));
    float backgroundPointerInfluence = mouseInfluence * (1.0 - localMorph);
    vec3 pointerVolume = pointerVolumeWave(mouseDelta.xy, uTime);
    animatedField += vec3(
      pointerVolume.xy * 3.6,
      pointerVolume.z * 10.0
    ) * backgroundPointerInfluence;
    vec3 animatedTarget = targetPosition
      + ambientOffset * mix(0.14, 0.18, localMorph);
    float bridgeMorph = 0.0;
    vec3 connectedField = mix(animatedField, animatedTarget, bridgeMorph);
    vec3 destination = mix(connectedField, animatedTarget, localMorph);
    vec3 toDestination = destination - position;

    float gatheringBoost = localMorph
      * (1.0 - smoothstep(0.84, 1.0, uMorph));
    float spring = mix(0.031, 0.105, localMorph)
      + gatheringBoost * 0.052;
    float returnControl = uReturnStrength * (1.0 - localMorph);
    spring += returnControl * 0.06;
    velocity += toDestination * spring * uDelta;
    vec2 ambientAdvection = vec2(
      sin(position.y * 0.0032 + uTime * 0.31 + flowPhase * 4.2),
      cos(position.x * 0.0028 - uTime * 0.27 + flowPhase * 3.7)
    );
    velocity.xy += ambientAdvection
      * 0.018
      * (1.0 - localMorph)
      * uDelta;
    vec3 arrivalVelocity = toDestination * 0.18;
    velocity = mix(
      velocity,
      arrivalVelocity,
      localMorph * 0.46 + returnControl * 0.4
    );
    float ambientFollow = (1.0 - localMorph) * (1.0 - returnControl);
    float ambientRelaxation = (
      1.0 - pow(0.86, uDelta)
    ) * ambientFollow;
    vec3 ambientArrivalVelocity = toDestination * 0.11;
    velocity = mix(
      velocity,
      ambientArrivalVelocity,
      ambientRelaxation
    );

    float damping = mix(0.885, 0.72, localMorph);
    damping = mix(damping, 0.79, gatheringBoost);
    damping = mix(damping, 0.76, returnControl);
    damping = mix(
      damping,
      0.86,
      clamp(backgroundPointerInfluence, 0.0, 1.0)
    );
    velocity *= pow(damping, uDelta);
    float speed = length(velocity);
    float maximumSpeed = mix(3.8, 4.4, localMorph)
      + gatheringBoost * 2.1;
    maximumSpeed = mix(
      maximumSpeed,
      4.2,
      clamp(backgroundPointerInfluence, 0.0, 1.0)
    );

    if (speed > maximumSpeed) velocity = velocity / speed * maximumSpeed;
    float settlingMask = max(localMorph, returnControl);
    float destinationDistance = length(toDestination);
    float projectedTravel = length(velocity) * uDelta;
    if (
      settlingMask > 0.45
      && dot(velocity, toDestination) > 0.0
      && projectedTravel > destinationDistance
    ) {
      velocity = toDestination / max(0.001, uDelta);
    }
    gl_FragColor = vec4(velocity, mouseInfluence);
  }
`;

const particleVertexShader = /* glsl */ `
  uniform sampler2D uPositionTexture;
  uniform sampler2D uVelocityTexture;
  uniform sampler2D uFieldPositionTexture;
  uniform sampler2D uTargetPositionTexture;
  uniform float uPointSize;
  uniform float uPixelRatio;
  uniform float uCameraZ;
  uniform float uMorph;
  uniform float uIntro;
  uniform float uTime;
  uniform float uExchangeAge;
  uniform float uExchangeRadius;
  uniform vec3 uMouse;
  uniform float uPointerStrength;

  attribute vec2 particleUv;

  varying float vAlpha;
  varying float vLuminance;
  varying float vPointerTint;
  varying float vPixelWidth;
  varying float vOrientation;
  varying vec2 vCapsule;

  ${pointerFieldShader}

  float hash21(vec2 point) {
    point = fract(point * vec2(123.34, 456.21));
    point += dot(point, point + 45.32);
    return fract(point.x * point.y);
  }

  float valueNoise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    local = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
    float a = hash21(cell);
    float b = hash21(cell + vec2(1.0, 0.0));
    float c = hash21(cell + vec2(0.0, 1.0));
    float d = hash21(cell + vec2(1.0, 1.0));
    return mix(mix(a, b, local.x), mix(c, d, local.x), local.y);
  }

  float movingLocalField(vec2 point, float time) {
    vec2 scaledPoint = point * 0.0031;
    float activity = 0.0;
    for (int index = 0; index < 3; index++) {
      float fieldIndex = float(index);
      float angle = fieldIndex * 2.0943951
        + sin(time * 0.12 + fieldIndex * 1.91) * 0.38;
      vec2 center = vec2(
        cos(angle) * 1.25,
        sin(angle) * 0.95
      );
      center += vec2(
        sin(time * 0.09 + fieldIndex * 2.17),
        cos(time * 0.075 + fieldIndex * 1.63)
      ) * 0.32;
      vec2 delta = (scaledPoint - center) * vec2(0.92, 1.08);
      activity += (1.0 - activity) * exp(-dot(delta, delta) * 2.2);
    }
    return smoothstep(0.16, 0.82, activity);
  }

  void main() {
    vec3 particlePosition = texture2D(uPositionTexture, particleUv).xyz;
    vec4 velocitySample = texture2D(uVelocityTexture, particleUv);
    vec3 velocity = velocitySample.xyz;
    vec4 fieldSample = texture2D(uFieldPositionTexture, particleUv);
    vec4 targetSample = texture2D(
      uTargetPositionTexture,
      particleUv
    );
    vec3 targetPosition = targetSample.xyz;
    float seed = fieldSample.w;
    float randomShapeSeed = fract(
      sin(dot(particleUv, vec2(127.1, 311.7))) * 43758.5453
    );
    float localShapeSeed = 0.5 + 0.5 * sin(
      fieldSample.x * 0.0021 + fieldSample.y * 0.0017
    );
    float shapeSeed = mix(localShapeSeed, randomShapeSeed, 0.38);
    float gatherMask = 1.0 - step(0.7, seed);
    float captureStart = seed * 0.55;
    float particleMorph = smoothstep(
      captureStart,
      min(0.84, captureStart + 0.14),
      uMorph
    ) * gatherMask;
    float contourLock = smoothstep(0.76, 0.96, uMorph) * gatherMask;
    particlePosition = mix(
      particlePosition,
      targetPosition,
      contourLock * 0.74
    );
    float backgroundTime = uTime * (1.2 / 0.85);
    // Advance each phase continuously so crests and troughs travel across the field.
    float phaseA = fieldSample.x * 0.0048
      + fieldSample.y * 0.0024
      - backgroundTime * 0.45;
    float phaseB = -fieldSample.x * 0.0025
      + fieldSample.y * 0.0045
      - backgroundTime * 0.38
      + 1.7;
    float phaseC = fieldSample.x * 0.0032
      - fieldSample.y * 0.0036
      + backgroundTime * 0.32
      + 3.1;
    float waveA = sin(phaseA);
    float waveB = sin(phaseB);
    float waveC = sin(phaseC);
    float wave = waveA * 0.4 + waveB * 0.34 + waveC * 0.26;
    float waveScale = smoothstep(-0.7, 0.7, wave);
    vec2 waveGradient = vec2(
      cos(phaseA) * 0.0048 * 0.4
        - cos(phaseB) * 0.0025 * 0.34
        + cos(phaseC) * 0.0032 * 0.26,
      cos(phaseA) * 0.0024 * 0.4
        + cos(phaseB) * 0.0045 * 0.34
        - cos(phaseC) * 0.0036 * 0.26
    );
    float evolvingNoise = valueNoise(
      fieldSample.xy * 0.0045
        + vec2(backgroundTime * 0.035, -backgroundTime * 0.027)
    );
    float localActivity = movingLocalField(fieldSample.xy, backgroundTime);
    float localNoise = (evolvingNoise - 0.5)
      * 0.18
      * smoothstep(0.18, 0.62, localActivity);
    localActivity = clamp(localActivity + localNoise, 0.0, 1.0);
    float introFlowOrder = clamp(
      0.48
        + wave * 0.22
        + (evolvingNoise - 0.5) * 0.24
        + (localActivity - 0.5) * 0.08
        + (shapeSeed - 0.5) * 0.06,
      0.0,
      1.0
    );
    float introPhase = uIntro - introFlowOrder * 0.56;
    float introReveal = smoothstep(-0.025, 0.32, introPhase);
    float introFront = smoothstep(-0.045, 0.08, introPhase)
      * (1.0 - smoothstep(0.17, 0.35, introPhase));
    float introFlowResponse = smoothstep(
      -0.82,
      0.68,
      wave
        + (evolvingNoise - 0.5) * 0.55
        + (localActivity - 0.5) * 0.18
    );
    float introSettled = smoothstep(0.72, 0.98, uIntro);
    float introAlpha = introReveal * mix(
      mix(0.58, 1.08, introFlowResponse),
      1.0,
      introSettled
    );
    float exchangeSeed = fract(
      sin(dot(particleUv, vec2(91.7, 173.3))) * 43758.5453
    );
    float exchangeSelector = fract(
      sin(dot(particleUv, vec2(187.3, 71.9))) * 43758.5453
    );
    float settled = step(0.86, uMorph);
    float nearbyProbability = pow(targetSample.w, 2.4) * 0.98;
    float incomingMask = step(exchangeSelector, nearbyProbability)
      * (1.0 - gatherMask)
      * settled;
    float liveDistanceFromTarget = length(
      particlePosition.xy - targetPosition.xy
    );
    float liveRangeMask = 1.0 - step(
      uExchangeRadius,
      liveDistanceFromTarget
    );
    incomingMask *= liveRangeMask;
    float exchangePhaseSeed = fract(
      sin(dot(particleUv, vec2(53.1, 241.9))) * 43758.5453
    );
    float exchangeRate = mix(
      0.105,
      0.17,
      fract(exchangeSeed * 5.37)
    );
    float exchangeOffset = fract(
      exchangeSeed * 0.7548777
        + exchangePhaseSeed * 0.5698403
    );
    float exchangeCycleDuration = 1.0 / exchangeRate;
    float exchangeOnsetDelay = exchangeOffset * exchangeCycleDuration;
    float exchangeOnset = smoothstep(
      exchangeOnsetDelay,
      exchangeOnsetDelay + 0.16,
      uExchangeAge
    );
    float exchangeActiveAge = max(
      0.0,
      uExchangeAge - exchangeOnsetDelay
    );
    float phaseVariation = sin(
      exchangeActiveAge
        * mix(0.11, 0.19, exchangePhaseSeed)
        + exchangeSeed * 12.0
    ) * 0.055 * smoothstep(0.0, 0.45, exchangeActiveAge);
    float exchangePhase = fract(
      exchangeActiveAge * exchangeRate
        + phaseVariation
    );
    float incomingProgress = smoothstep(0.08, 0.36, exchangePhase)
      * incomingMask
      * exchangeOnset;
    float incomingEase = 1.0 - pow(1.0 - incomingProgress, 3.0);
    particlePosition = mix(
      particlePosition,
      targetPosition,
      incomingEase
    );
    float textBlend = max(particleMorph, incomingEase);
    vec2 renderedPointerDelta = particlePosition.xy - uMouse.xy;
    float renderedPointerInfluence = velocitySample.w;
    vec3 pointerVolume = pointerVolumeWave(
      renderedPointerDelta,
      uTime
    );
    particlePosition += vec3(
      pointerVolume.xy * 5.1,
      pointerVolume.z * 21.0
    ) * renderedPointerInfluence;

    vec4 mvPosition = modelViewMatrix * vec4(particlePosition, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    float perspective = uCameraZ / max(1.0, -mvPosition.z);
    float depthScale = mix(
      0.68,
      1.3,
      smoothstep(-210.0, 210.0, particlePosition.z)
    );
    // Like Antigravity's scale response, one field drives the whole particle.
    // The pointer response is already smoothed in the simulation texture.
    float ambientEnergy = smoothstep(0.08, 0.92,
      waveScale * 0.64 + localActivity * 0.3 + evolvingNoise * 0.06
    );
    float focusedEnergy = smoothstep(0.12, 1.0, waveScale)
      * mix(0.55, 1.0, smoothstep(0.2, 0.9, localActivity));
    // Balance the broad wave and the localized crest without changing their motion.
    ambientEnergy = mix(ambientEnergy, focusedEnergy, 0.5);
    // Increase contrast smoothly around the midpoint while preserving both endpoints.
    float waveContrast = 2.4;
    float contrastedWave = wave * waveContrast
      / sqrt(1.0 + (waveContrast * waveContrast - 1.0) * wave * wave);
    float normalizedWave = contrastedWave * 0.5 + 0.5;
    // Bias ordinary waves downward without changing the floor or peak.
    float waveResponse = normalizedWave * (0.8 + 0.2 * normalizedWave);
    float energy = mix(0.03, 0.9, pow(waveResponse, 1.45)) * 0.85;
    float pointerLight = smoothstep(-0.68, 0.72, pointerVolume.z);
    float pointerEnergy = ambientEnergy
      + (1.0 - ambientEnergy) * renderedPointerInfluence
      * mix(0.48, 0.94, pointerLight);
    energy = mix(
      energy,
      pointerEnergy,
      smoothstep(0.0, 0.72, renderedPointerInfluence)
    );
    energy = clamp(energy, 0.0, 1.0);
    float sizeVariation = mix(0.82, 1.18, randomShapeSeed);
    float fieldLength = mix(0.7, 3.78, pow(energy, 1.45)) * sizeVariation;
    // Reduce ambient peaks by 15%, restoring the original dimensions under the pointer.
    fieldLength *= mix(1.0, 0.85,
      smoothstep(0.0, 0.85, energy)
        * (1.0 - smoothstep(0.0, 0.72, renderedPointerInfluence))
    );
    // Lower ambient dimensions (including their peak) by 10%; preserve pointer sizing.
    fieldLength *= mix(1.0, 0.9,
      1.0 - smoothstep(0.0, 0.72, renderedPointerInfluence)
    );
    // Antigravity's rounded body is about 2.5:1; keep the ends visibly round.
    float aspectRatio = mix(1.05, 2.5, smoothstep(0.08, 0.9, energy));
    float fieldWidth = fieldLength / aspectRatio;
    float textLength = mix(1.15, 1.75, shapeSeed)
      * mix(1.0, 1.75, renderedPointerInfluence);
    float textWidth = mix(0.72, 1.05, shapeSeed)
      * mix(1.0, 1.3, renderedPointerInfluence);
    float particleLength = mix(fieldLength, textLength, textBlend);
    float particleWidth = mix(fieldWidth, textWidth, textBlend);
    particleLength *= mix(1.0, 1.1, smoothstep(0.0, 0.72, renderedPointerInfluence));
    particleWidth *= mix(1.0, 1.1, smoothstep(0.0, 0.72, renderedPointerInfluence));
    float projectedScale = (uPointSize / 2.17) * perspective * depthScale
      * mix(0.82, 1.0, introReveal) * (1.0 + introFront * 0.12);
    particleLength *= projectedScale;
    particleWidth *= projectedScale;
    // Pad the raster, not the visible dot: subpixel particles keep smooth edges.
    gl_PointSize = max(4.0, particleLength + 2.0) * uPixelRatio;
    vPixelWidth = 1.0 / gl_PointSize;
    vCapsule = vec2(
      max(0.0, particleLength - particleWidth) * 0.5,
      particleWidth * 0.5
    ) * uPixelRatio / gl_PointSize;
    vLuminance = mix(
      energy,
      mix(0.72, 1.0, renderedPointerInfluence),
      textBlend
    );
    vPointerTint = renderedPointerInfluence
      * mix(0.18, 1.0, pointerLight);
    vec2 waveTangent = normalize(
      vec2(-waveGradient.y, waveGradient.x) + vec2(0.0001)
    );
    vec2 pointerWaveTangent = normalize(
      vec2(-renderedPointerDelta.y, renderedPointerDelta.x)
        + vec2(0.0001)
    );
    vec2 travelDirection = normalize(velocity.xy + vec2(0.0001));
    float travelWeight = smoothstep(0.08, 0.8, length(velocity.xy));
    vec2 ambientDirection = normalize(
      mix(waveTangent, travelDirection, travelWeight * 0.28)
    );
    vec2 structuralDirection = normalize(mix(
      ambientDirection,
      pointerWaveTangent,
      renderedPointerInfluence * 0.4
    ));
    vOrientation = atan(structuralDirection.y, structuralDirection.x)
      + (shapeSeed - 0.5) * 0.055
      + (localActivity - 0.5) * 0.16
      + (evolvingNoise - 0.5) * 0.08;
    float incomingFadeIn = smoothstep(0.005, 0.035, exchangePhase);
    float incomingFadeOut = 1.0 - smoothstep(0.76, 0.86, exchangePhase);
    float incomingPresence = incomingFadeIn * incomingFadeOut;
    float departureSelector = fract(
      sin(dot(particleUv, vec2(233.7, 119.3))) * 43758.5453
    );
    float departureMask = step(departureSelector, 0.12)
      * particleMorph
      * settled
      * exchangeOnset;
    float departureFadeOut = smoothstep(0.3, 0.4, exchangePhase);
    float departureFadeIn = smoothstep(0.9, 0.98, exchangePhase);
    float departurePresence = max(
      1.0 - departureFadeOut,
      departureFadeIn
    );
    float activeIncomingMask = incomingMask * exchangeOnset;
    float presence = mix(1.0, incomingPresence, activeIncomingMask)
      * mix(1.0, departurePresence, departureMask);
    // Ambient opacity follows energy directly; keep the existing pointer response.
    float fieldAlpha = mix(
      mix(0.06, 0.92, energy),
      mix(0.24, 0.92, smoothstep(0.02, 0.88, energy)),
      smoothstep(0.0, 0.2, renderedPointerInfluence)
    );
    float alphaResponse = mix(fieldAlpha, 0.82, textBlend);
    vAlpha = clamp(
      introAlpha * presence * alphaResponse,
      0.0,
      1.0
    );
  }
`;

const particleFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vLuminance;
  varying float vPointerTint;
  varying float vPixelWidth;
  varying float vOrientation;
  varying vec2 vCapsule;

  void main() {
    vec2 point = gl_PointCoord - 0.5;
    mat2 rotation = mat2(
      cos(vOrientation), -sin(vOrientation),
      sin(vOrientation), cos(vOrientation)
    );
    vec2 localPoint = rotation * point;
    float nearestX = clamp(localPoint.x, -vCapsule.x, vCapsule.x);
    // Spread subpixel bodies over a stable footprint, conserving capsule area.
    float filteredRadius = max(vCapsule.y, vPixelWidth * 0.5);
    float bodyArea = vCapsule.y * (3.14159265 * vCapsule.y + 4.0 * vCapsule.x);
    float filteredArea = filteredRadius * (3.14159265 * filteredRadius + 4.0 * vCapsule.x);
    float distanceToEdge = length(localPoint - vec2(nearestX, 0.0)) - filteredRadius;
    // A fixed screen-pixel filter avoids derivative collapse on subpixel dots.
    float edgeWidth = vPixelWidth * 0.75;
    float coverage = 1.0 - smoothstep(-edgeWidth, edgeWidth, distanceToEdge);
    float alpha = coverage * (bodyArea / filteredArea) * vAlpha;
    if (alpha <= 0.0) discard;

    // A restrained cyan highlight grows with the body, without a separate halo.
    vec3 color = mix(
      vec3(0.32, 0.75, 0.94),
      vec3(0.52, 0.86, 1.0),
      pow(vLuminance, 1.5) * 0.62
    ) * mix(0.72, 1.0, vLuminance);
    color = mix(
      color,
      vec3(0.1, 0.72, 1.0),
      vPointerTint * 0.72
    );
    gl_FragColor = vec4(color, alpha);
  }
`;

const outlineParticleVertexShader = /* glsl */ `
  uniform float uPointScale;
  uniform float uMorph;
  uniform float uTime;
  uniform float uExchangeAge;
  uniform float uPixelRatio;
  uniform vec3 uMouse;
  uniform float uPointerStrength;

  attribute float aSeed;

  varying float vAlpha;
  varying float vGlow;
  varying float vPointerGlow;

  ${pointerFieldShader}

  void main() {
    float reveal = smoothstep(0.32, 0.88, uMorph);
    vec3 pointPosition = position;
    float phaseA = position.x * 0.0048
      + position.y * 0.0024
      + sin(uTime * 0.81 + position.y * 0.0008) * 1.15;
    float phaseB = -position.x * 0.0025
      + position.y * 0.0045
      + cos(uTime * 0.666 + position.x * 0.0007) * 1.05
      + 1.7;
    float phaseC = position.x * 0.0032
      - position.y * 0.0036
      + sin(uTime * 0.522 + 1.3) * 0.92
      + 3.1;
    float waveA = sin(phaseA);
    float waveB = sin(phaseB);
    float waveC = sin(phaseC);
    float wave = waveA * 0.4 + waveB * 0.34 + waveC * 0.26;
    float localActivity = smoothstep(
      -0.72,
      0.72,
      sin(position.x * 0.0031 - position.y * 0.0027 + uTime * 0.74)
    );
    vec2 waveGradient = vec2(
      cos(phaseA) * 0.0048 * 0.4
        - cos(phaseB) * 0.0025 * 0.34
        + cos(phaseC) * 0.0032 * 0.26,
      cos(phaseA) * 0.0024 * 0.4
        + cos(phaseB) * 0.0045 * 0.34
        - cos(phaseC) * 0.0036 * 0.26
    );
    vec2 waveTangent = normalize(
      vec2(-waveGradient.y, waveGradient.x) + vec2(0.0001)
    );
    pointPosition.xy += waveTangent
      * sin(uTime * 0.82 + aSeed * 13.0)
      * mix(0.65, 1.25, localActivity)
      * reveal;
    vec2 pointerDelta = pointPosition.xy - uMouse.xy;
    float pointerInfluence = pointerFieldInfluence(
      pointerDelta,
      uTime,
      uPointerStrength
    ) * reveal;
    vec3 pointerVolume = pointerVolumeWave(pointerDelta, uTime);
    pointPosition += vec3(
      pointerVolume.xy * 3.7,
      pointerVolume.z * 15.0
    ) * pointerInfluence;
    float pointerVolumeLight = smoothstep(-0.68, 0.72, pointerVolume.z);
    vPointerGlow = pointerInfluence
      * mix(0.2, 1.0, pointerVolumeLight);

    float glowCycle = 0.5 + 0.5 * sin(
      uTime * mix(0.72, 1.08, aSeed)
        + aSeed * 31.0
        + wave * 0.32
    );
    float idleGlow = pow(smoothstep(0.58, 1.0, glowCycle), 2.2);
    vGlow = max(
      idleGlow,
      vPointerGlow * 0.86
    ) * reveal;
    float exchangeRate = mix(
      0.105,
      0.17,
      fract(aSeed * 5.37)
    );
    float exchangePhaseSeed = fract(sin(aSeed * 89.7) * 43758.5453);
    float exchangeOffset = fract(
      aSeed * 0.7548777
        + exchangePhaseSeed * 0.5698403
    );
    float exchangePhase = fract(
      uExchangeAge * exchangeRate
        + exchangeOffset
        + sin(
          uExchangeAge
            * mix(0.11, 0.19, exchangePhaseSeed)
            + aSeed * 12.0
        ) * 0.055
    );
    float departureMask = step(
      0.88,
      fract(sin(aSeed * 237.1) * 43758.5453)
    );
    float departureFadeOut = smoothstep(0.3, 0.4, exchangePhase);
    float departureFadeIn = smoothstep(0.9, 0.98, exchangePhase);
    float departurePresence = max(
      1.0 - departureFadeOut,
      departureFadeIn
    );
    vec4 mvPosition = modelViewMatrix * vec4(pointPosition, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = mix(1.05, 1.6, aSeed) * 1.265
      * uPointScale
      * uPixelRatio
      * reveal
      * (1.0 + idleGlow * reveal * 1.115)
      * (
        1.0
          + pointerInfluence * 0.06
          + pointerVolume.z * pointerInfluence * 0.18
      );
    vAlpha = reveal
      * mix(0.55, 0.78, aSeed)
      * (1.0 + vGlow * 0.24)
      * mix(1.0, departurePresence, departureMask);
  }
`;

const outlineParticleFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vGlow;
  varying float vPointerGlow;

  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float core = 1.0 - smoothstep(0.3, 0.48, distanceToCenter);
    float halo = 1.0 - smoothstep(0.08, 0.5, distanceToCenter);
    float particleAlpha = core + halo * (
      vGlow * 0.42 + vPointerGlow * 0.46
    );
    if (particleAlpha <= 0.01) discard;
    vec3 color = mix(
      vec3(0.32, 0.75, 0.94),
      vec3(0.72, 0.92, 1.0),
      clamp(vGlow * 0.62, 0.0, 1.0)
    );
    color = mix(
      color,
      vec3(0.1, 0.7, 1.0),
      clamp(vPointerGlow * 0.5, 0.0, 1.0)
    );
    color *= 1.188 + clamp(vGlow, 0.0, 1.0) * 0.11;
    gl_FragColor = vec4(
      color,
      particleAlpha * vAlpha * (1.0 + vPointerGlow * 0.15)
    );
  }
`;

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

const HERO_REFERENCE_WIDTH = 1614;
const HERO_REFERENCE_HEIGHT = 912 * 1.7;
const PARTICLE_COUNT_RATIO = 0.9;

type Simulation = {
  gpu: GPUComputationRenderer;
  positionVariable: Variable;
  velocityVariable: Variable;
  fieldTexture: THREE.DataTexture;
  targetTexture: THREE.DataTexture;
  material: THREE.ShaderMaterial;
  points: THREE.Points;
  outlineMaterial: THREE.ShaderMaterial;
  outlinePoints: THREE.Points;
};

export function HeroEffect() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const section = root?.closest<HTMLElement>("section");
    const stage = section?.parentElement;
    const title = section?.querySelector<HTMLElement>("#hero-title");
    const accentLine = section?.querySelector<HTMLElement>("[data-hero-accent]");
    const firstLine = title?.children.item(0) as HTMLElement | null;
    const thirdLine = title?.children.item(2) as HTMLElement | null;
    const bottomLink = section?.querySelector<HTMLAnchorElement>("[data-hero-bottom-side][href]");
    if (
      !root
      || !canvas
      || !section
      || !stage
      || !title
      || !accentLine
      || !firstLine
      || !thirdLine
    ) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const cameraZ = 900;
    const camera = new THREE.PerspectiveCamera(45, 1, 1, 2200);
    camera.position.z = cameraZ;
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new OutputPass());

    let simulation: Simulation | null = null;
    let width = 1;
    let height = 1;
    let titleSpreadDepth = 0;
    let firstGatherOffset = 0;
    let thirdGatherOffset = 0;
    let currentMorph = reducedMotion ? 1 : 0;
    let morphTarget = reducedMotion ? 1 : 0;
    let pointerTargetStrength = 0;
    let pointerStrength = 0;
    let frame = 0;
    let resizeFrame = 0;
    let visible = true;
    let disposed = false;
    let lastFrameAt = performance.now();
    let stageStartY = 0;
    let lastScrollY = 0;
    let exchangeStartedAt: number | null = null;
    let bottomGathered = false;
    let bottomLinkRestoreTimer = 0;
    const startedAt = performance.now();
    const pointerWorld = new THREE.Vector3(10000, 10000, 0);
    const pointerAnchorWorld = pointerWorld.clone();
    const pointerTargetWorld = pointerWorld.clone();
    const pointerFollowRate = 3.4;
    let pointerInitialized = false;

    const disposeSimulation = () => {
      if (!simulation) return;
      scene.remove(simulation.points);
      scene.remove(simulation.outlinePoints);
      simulation.points.geometry.dispose();
      simulation.outlinePoints.geometry.dispose();
      simulation.material.dispose();
      simulation.outlineMaterial.dispose();
      simulation.fieldTexture.dispose();
      simulation.targetTexture.dispose();
      simulation.gpu.dispose();
      simulation = null;
    };

    const buildTargetSamples = () => {
      const sectionBounds = section.getBoundingClientRect();
      const lineBounds = accentLine.getBoundingClientRect();
      const computed = getComputedStyle(accentLine);
      const sampleWidth = Math.min(900, Math.max(420, Math.round(lineBounds.width * 1.15)));
      const nominalSampleHeight = Math.max(
        80,
        Math.round(sampleWidth * lineBounds.height / Math.max(1, lineBounds.width)),
      );
      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = sampleWidth;
      sampleCanvas.height = nominalSampleHeight;
      let context = sampleCanvas.getContext("2d", { willReadFrequently: true });
      if (!context) return null;

      const scale = sampleWidth / Math.max(1, lineBounds.width);
      const localLeft = lineBounds.left
        - sectionBounds.left
        + lineBounds.width / 2
        - sampleWidth / (2 * scale);
      const glyphCenterY = lineBounds.top
        - sectionBounds.top
        + getGlyphCenterOffsetY(accentLine);
      const scaledFontSize = Number.parseFloat(computed.fontSize) * scale;
      const font = `${computed.fontWeight} ${scaledFontSize}px ${computed.fontFamily}`;
      context.font = font;
      context.textAlign = "left";
      context.textBaseline = "alphabetic";
      if ("letterSpacing" in context) {
        const spacing = Number.parseFloat(computed.letterSpacing);
        context.letterSpacing = `${Number.isFinite(spacing) ? spacing * scale : 0}px`;
      }
      const text = accentLine.dataset.heroText ?? accentLine.textContent ?? "";
      const metrics = context.measureText(text);
      const glyphHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
      const strokeWidth = Math.max(1.5, scale * 1.35);
      const verticalPadding = Math.max(4, Math.ceil(scaledFontSize * 0.05));
      const sampleHeight = Math.max(
        nominalSampleHeight,
        Math.ceil(glyphHeight + strokeWidth + verticalPadding * 2),
      );
      const localTop = glyphCenterY - sampleHeight / (2 * scale);

      if (sampleCanvas.height !== sampleHeight) {
        sampleCanvas.height = sampleHeight;
        context = sampleCanvas.getContext("2d", { willReadFrequently: true });
        if (!context) return null;
        context.font = font;
        context.textAlign = "left";
        context.textBaseline = "alphabetic";
        if ("letterSpacing" in context) {
          const spacing = Number.parseFloat(computed.letterSpacing);
          context.letterSpacing = `${Number.isFinite(spacing) ? spacing * scale : 0}px`;
        }
      }

      context.fillStyle = "#000";
      context.fillRect(0, 0, sampleWidth, sampleHeight);
      const baseline = (sampleHeight - glyphHeight) / 2 + metrics.actualBoundingBoxAscent;
      context.strokeStyle = "#fff";
      context.lineWidth = strokeWidth;
      context.lineJoin = "round";
      context.strokeText(text, (sampleWidth - metrics.width) / 2, baseline);

      const outlinePixels = context.getImageData(
        0,
        0,
        sampleWidth,
        sampleHeight,
      ).data;
      const rawOutlineSamples: Array<{ x: number; y: number }> = [];
      for (let y = 0; y < sampleHeight; y += 1) {
        for (let x = 0; x < sampleWidth; x += 1) {
          if (outlinePixels[(y * sampleWidth + x) * 4] > 40) {
            rawOutlineSamples.push({ x, y });
          }
        }
      }

      context.fillStyle = "#000";
      context.fillRect(0, 0, sampleWidth, sampleHeight);
      context.fillStyle = "#fff";
      context.fillText(text, (sampleWidth - metrics.width) / 2, baseline);
      const fillPixels = context.getImageData(
        0,
        0,
        sampleWidth,
        sampleHeight,
      ).data;
      const interiorSamples: Array<{ x: number; y: number }> = [];
      for (let y = 0; y < sampleHeight; y += 2) {
        for (let x = 0; x < sampleWidth; x += 2) {
          if (fillPixels[(y * sampleWidth + x) * 4] > 80) {
            interiorSamples.push({ x, y });
          }
        }
      }
      if (rawOutlineSamples.length === 0 || interiorSamples.length === 0) {
        return null;
      }
      const outlineCellSize = Math.max(2, Math.round(scale * 3));
      const outlineCells = new Map<
        string,
        {
          x: number;
          y: number;
          count: number;
        }
      >();
      rawOutlineSamples.forEach(({ x, y }) => {
        const key = `${Math.floor(x / outlineCellSize)}:${Math.floor(y / outlineCellSize)}`;
        const cell = outlineCells.get(key);
        if (cell) {
          cell.x += x;
          cell.y += y;
          cell.count += 1;
        } else {
          outlineCells.set(key, {
            x,
            y,
            count: 1,
          });
        }
      });
      const outlineSamples = Array.from(outlineCells.values(), (cell) => ({
        x: cell.x / cell.count,
        y: cell.y / cell.count,
      }));
      outlineSamples.sort((a, b) => a.x - b.x || a.y - b.y);
      interiorSamples.sort((a, b) => a.x - b.x || a.y - b.y);


      return {
        outlineSamples,
        interiorSamples,
        scale,
        localLeft,
        localTop,
        localWidth: lineBounds.width,
        localHeight: lineBounds.height,
      };
    };

    const setupSimulation = () => {
      disposeSimulation();
      const targetData = buildTargetSamples();
      if (!targetData) return;

      const isMobile = width <= 768;
      // Cover the viewport after rotating the field. Rotating a narrow portrait
      // rectangle directly leaves large empty wedges at its opposite corners.
      const rotation = Math.PI / 6;
      const desktopFieldWidth = Math.max(width, HERO_REFERENCE_WIDTH);
      const expandDesktopField = !isMobile
        && (width > HERO_REFERENCE_WIDTH || height > HERO_REFERENCE_HEIGHT);
      const fieldWidth = isMobile
        ? width * Math.cos(rotation) + height * Math.sin(rotation)
        : expandDesktopField
          ? Math.max(desktopFieldWidth, width * Math.cos(rotation) + height * Math.sin(rotation))
          : desktopFieldWidth;
      const fieldHeight = isMobile
        ? height * Math.cos(rotation) + width * Math.sin(rotation)
        : expandDesktopField
          ? Math.max(HERO_REFERENCE_HEIGHT, height * Math.cos(rotation) + width * Math.sin(rotation))
          : HERO_REFERENCE_HEIGHT;
      const capableDevice = (navigator.hardwareConcurrency || 4) >= 8;
      const desktopTextureSize = capableDevice ? 54 : 49;
      const particleCountScale = Math.sqrt(1.08 * 0.9 * 0.9);
      const baseTextureSize = isMobile
        ? Math.min(60, Math.ceil(Math.sqrt(fieldWidth * fieldHeight) / 27))
        : Math.round(
            desktopTextureSize
              // Expand coverage without increasing the existing particle budget.
              * Math.sqrt(desktopFieldWidth / HERO_REFERENCE_WIDTH)
              * particleCountScale,
          );
      const textureSize = Math.round(
        baseTextureSize * Math.sqrt(PARTICLE_COUNT_RATIO),
      );
      const particleCount = textureSize * textureSize;
      // A square simulation texture need not produce a square grid: keep the
      // visible spacing even on portrait screens instead of stretching rows.
      const fieldColumns = isMobile
        ? Math.round(Math.sqrt(particleCount * fieldWidth / fieldHeight))
        : textureSize;
      const fieldRows = isMobile ? Math.ceil(particleCount / fieldColumns) : textureSize;
      const gpu = new GPUComputationRenderer(textureSize, textureSize, renderer);
      const initialPositionTexture = gpu.createTexture();
      const initialVelocityTexture = gpu.createTexture();
      const fieldTexture = gpu.createTexture();
      const targetTexture = gpu.createTexture();
      const initialPositions = initialPositionTexture.image.data as Float32Array;
      const initialVelocities = initialVelocityTexture.image.data as Float32Array;
      const fieldPositions = fieldTexture.image.data as Float32Array;
      const targetPositions = targetTexture.image.data as Float32Array;
      const participatingParticles: Array<{
        index: number;
        fieldScreenX: number;
      }> = [];
      const falloffScale = Math.max(
        targetData.localHeight * 1.92,
        // Wider coverage must not enlarge the text's gathering radius.
        Math.min(fieldWidth, isMobile ? fieldHeight : HERO_REFERENCE_HEIGHT) * 0.1875,
      );
      const exchangeRadius = falloffScale * 0.95;
      const glyphSampleX = new Float32Array(
        targetData.outlineSamples.length,
      );
      const glyphSampleY = new Float32Array(
        targetData.outlineSamples.length,
      );
      targetData.outlineSamples.forEach((sample, index) => {
        glyphSampleX[index] = targetData.localLeft
          + sample.x / targetData.scale;
        glyphSampleY[index] = targetData.localTop
          + sample.y / targetData.scale;
      });
      const fieldRotation = -30 * Math.PI / 180;
      const fieldRotationCos = Math.cos(fieldRotation);
      const fieldRotationSin = Math.sin(fieldRotation);

      for (let index = 0; index < particleCount; index += 1) {
        const dataIndex = index * 4;
        const seedA = seededRandom(index + 17);
        const seedB = seededRandom(index + 97);
        const seedC = seededRandom(index + 211);
        const gatherSeed = seededRandom(index + 733);
        const gridX = index % fieldColumns;
        const gridY = Math.floor(index / fieldColumns);
        const baseU = (gridX + 0.5) / fieldColumns;
        const baseV = (gridY + 0.5) / fieldRows;
        const gridU = baseU + (seedA - 0.5) * 0.24 / fieldColumns;
        const gridV = baseV + (seedB - 0.5) * 0.24 / fieldRows;
        const normalizedX = gridU - 0.5;
        const normalizedY = 0.5 - gridV;
        const streamPhase = baseV * Math.PI * 5.0;
        const streamWarpX = (
          Math.sin(normalizedY * Math.PI * 2.2 + streamPhase * 0.32)
            * fieldWidth * 0.014
        );
        const streamWarpY = (
          Math.sin(normalizedX * Math.PI * 2.4 + streamPhase)
            * fieldHeight * 0.018
          + Math.sin(
            normalizedX * Math.PI * 5.2 - baseV * Math.PI * 2.0,
          ) * fieldHeight * 0.009
        );
        const unrotatedFieldX = normalizedX * fieldWidth * 1.16
          + streamWarpX;
        const unrotatedFieldY = normalizedY * fieldHeight * 1.08
          + streamWarpY;
        const fieldX = unrotatedFieldX * fieldRotationCos
          - unrotatedFieldY * fieldRotationSin;
        const fieldY = unrotatedFieldX * fieldRotationSin
          + unrotatedFieldY * fieldRotationCos;
        const fieldZ = 0;
        const fieldScreenX = fieldX + width / 2;
        const fieldScreenY = height / 2 - fieldY;

        const sample = targetData.outlineSamples[
          Math.floor(
            seededRandom(index + 1201) * targetData.outlineSamples.length,
          )
        ];
        const targetScreenX = targetData.localLeft + sample.x / targetData.scale;
        const targetScreenY = targetData.localTop + sample.y / targetData.scale;
        const targetX = targetScreenX - width / 2 + (seedB - 0.5) * 1.4;
        const targetY = height / 2 - targetScreenY + (seedC - 0.5) * 1.4;
        const targetZ = 0;

        fieldPositions[dataIndex] = fieldX;
        fieldPositions[dataIndex + 1] = fieldY;
        fieldPositions[dataIndex + 2] = fieldZ;
        let closestGlyphDistanceSquared = Number.POSITIVE_INFINITY;
        let closestGlyphSampleIndex = 0;
        for (
          let sampleIndex = 0;
          sampleIndex < glyphSampleX.length;
          sampleIndex += 1
        ) {
          const glyphDistanceX = fieldScreenX - glyphSampleX[sampleIndex];
          const glyphDistanceY = fieldScreenY - glyphSampleY[sampleIndex];
          const glyphDistanceSquared = (
            glyphDistanceX * glyphDistanceX
              + glyphDistanceY * glyphDistanceY
          );
          if (glyphDistanceSquared < closestGlyphDistanceSquared) {
            closestGlyphDistanceSquared = glyphDistanceSquared;
            closestGlyphSampleIndex = sampleIndex;
          }
        }
        const distanceFromText = Math.sqrt(
          closestGlyphDistanceSquared,
        );
        const normalizedDistance = distanceFromText / falloffScale;
        const captureProbability = Math.exp(
          -2.2 * normalizedDistance * normalizedDistance,
        );
        const exchangeReserveProbability = (
          captureProbability * captureProbability * 0.2
        );
        const reservedForExchange = (
          seededRandom(index + 1543) < exchangeReserveProbability
        );
        const participates = (
          !reservedForExchange && gatherSeed < captureProbability
        );
        if (participates) {
          participatingParticles.push({ index, fieldScreenX });
        } else {
          targetPositions[dataIndex] = (
            glyphSampleX[closestGlyphSampleIndex] - width / 2
          ) + (seedB - 0.5) * 0.45;
          targetPositions[dataIndex + 1] = (
            height / 2 - glyphSampleY[closestGlyphSampleIndex]
          ) + (seedC - 0.5) * 0.45;
        }
        const captureRank = participates
          ? Math.min(
              0.699,
              Math.min(1, normalizedDistance) * 0.5
                + seededRandom(index + 997) * 0.12,
            )
          : 1;
        // Measure against the actual glyph contour rather than its bounding
        // rectangle, then thin continuously with squared-distance falloff.
        fieldPositions[dataIndex + 3] = captureRank;
        if (participates) {
          targetPositions[dataIndex] = targetX;
          targetPositions[dataIndex + 1] = targetY;
        }
        targetPositions[dataIndex + 2] = targetZ;
        targetPositions[dataIndex + 3] = distanceFromText <= exchangeRadius
          ? captureProbability
          : 0;

        const startAtTarget = reducedMotion && captureRank < 0.7;
        initialPositions[dataIndex] = startAtTarget ? targetX : fieldX;
        initialPositions[dataIndex + 1] = startAtTarget ? targetY : fieldY;
        initialPositions[dataIndex + 2] = startAtTarget ? targetZ : fieldZ;
        initialPositions[dataIndex + 3] = 1;
        initialVelocities[dataIndex] = (seedA - 0.5) * 0.08;
        initialVelocities[dataIndex + 1] = (seedB - 0.5) * 0.08;
        initialVelocities[dataIndex + 2] = (seedC - 0.5) * 0.08;
        initialVelocities[dataIndex + 3] = 0;
      }

      // Keep the same distance-based participant set, but distribute those
      // particles deterministically across the complete glyph contour. Sorting
      // both sides by x preserves locality and prevents random outline gaps.
      participatingParticles.sort(
        (a, b) => a.fieldScreenX - b.fieldScreenX,
      );
      const interiorParticles = participatingParticles.filter(
        ({ index }) => seededRandom(index + 1801) < 0.1,
      );
      const outlineParticles = participatingParticles.filter(
        ({ index }) => seededRandom(index + 1801) >= 0.1,
      );
      const assignTargets = (
        particles: typeof participatingParticles,
        samples: Array<{ x: number; y: number }>,
        jitter: number,
      ) => {
        particles.forEach(({ index }, rank) => {
          const dataIndex = index * 4;
          const seedB = seededRandom(index + 97);
          const seedC = seededRandom(index + 211);
          const sampleProgress = (
            rank + seededRandom(index + 1409) * 0.28
          ) / Math.max(1, particles.length);
          const sample = samples[
            Math.min(
              samples.length - 1,
              Math.floor(sampleProgress * samples.length),
            )
          ];
          const targetScreenX = targetData.localLeft + sample.x / targetData.scale;
          const targetScreenY = targetData.localTop + sample.y / targetData.scale;
          const targetX = targetScreenX - width / 2 + (seedB - 0.5) * jitter;
          const targetY = height / 2 - targetScreenY + (seedC - 0.5) * jitter;
          const targetZ = 0;

          targetPositions[dataIndex] = targetX;
          targetPositions[dataIndex + 1] = targetY;
          targetPositions[dataIndex + 2] = targetZ;

          if (reducedMotion && fieldPositions[dataIndex + 3] < 0.7) {
            initialPositions[dataIndex] = targetX;
            initialPositions[dataIndex + 1] = targetY;
            initialPositions[dataIndex + 2] = targetZ;
          }
        });
      };
      assignTargets(outlineParticles, targetData.outlineSamples, 0.6);
      assignTargets(interiorParticles, targetData.interiorSamples, 1.2);

      const positionVariable = gpu.addVariable("texturePosition", positionFragmentShader, initialPositionTexture);
      const velocityVariable = gpu.addVariable("textureVelocity", velocityFragmentShader, initialVelocityTexture);
      gpu.setVariableDependencies(positionVariable, [positionVariable, velocityVariable]);
      gpu.setVariableDependencies(velocityVariable, [positionVariable, velocityVariable]);
      positionVariable.material.uniforms.uDelta = { value: 1 };
      velocityVariable.material.uniforms.uFieldPosition = { value: fieldTexture };
      velocityVariable.material.uniforms.uTargetPosition = { value: targetTexture };
      velocityVariable.material.uniforms.uMouse = { value: pointerWorld };
      velocityVariable.material.uniforms.uPointerStrength = { value: 0 };
      velocityVariable.material.uniforms.uMorph = { value: currentMorph };
      velocityVariable.material.uniforms.uReturnStrength = { value: 0 };
      velocityVariable.material.uniforms.uTime = { value: 0 };
      velocityVariable.material.uniforms.uDelta = { value: 1 };
      const error = gpu.init();
      if (error) {
        fieldTexture.dispose();
        targetTexture.dispose();
        gpu.dispose();
        return;
      }

      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const particleUvs = new Float32Array(particleCount * 2);
      for (let y = 0; y < textureSize; y += 1) {
        for (let x = 0; x < textureSize; x += 1) {
          const index = y * textureSize + x;
          particleUvs[index * 2] = (x + 0.5) / textureSize;
          particleUvs[index * 2 + 1] = (y + 0.5) / textureSize;
        }
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("particleUv", new THREE.BufferAttribute(particleUvs, 2));

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uPositionTexture: { value: gpu.getCurrentRenderTarget(positionVariable).texture },
          uVelocityTexture: { value: gpu.getCurrentRenderTarget(velocityVariable).texture },
          uFieldPositionTexture: { value: fieldTexture },
          uTargetPositionTexture: { value: targetTexture },
          // Keep the desktop particle shape, with a smaller mobile projection.
          uPointSize: { value: 2.17 * (isMobile ? 0.72 : 1) },
          uPixelRatio: { value: renderer.getPixelRatio() },
          uCameraZ: { value: cameraZ },
          uMorph: { value: currentMorph },
          uIntro: { value: reducedMotion ? 1 : 0 },
          uTime: { value: 0 },
          uExchangeAge: { value: 0 },
          uExchangeRadius: { value: exchangeRadius },
          uMouse: { value: pointerWorld },
          uPointerStrength: { value: 0 },
        },
        vertexShader: particleVertexShader,
        fragmentShader: particleFragmentShader,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.NormalBlending,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);

      const maximumOutlineParticles = Math.round(
        (width < 720 ? 420 : 720) * 1.2 * 1.265 * PARTICLE_COUNT_RATIO,
      );
      const outlineParticleCount = Math.min(
        maximumOutlineParticles,
        targetData.outlineSamples.length,
      );
      const outlinePositions = new Float32Array(outlineParticleCount * 3);
      const outlineSeeds = new Float32Array(outlineParticleCount);
      for (let index = 0; index < outlineParticleCount; index += 1) {
        const sample = targetData.outlineSamples[
          Math.min(
            targetData.outlineSamples.length - 1,
            Math.floor(
              (index / Math.max(1, outlineParticleCount))
                * targetData.outlineSamples.length,
            ),
          )
        ];
        const positionIndex = index * 3;
        const outlineSeed = seededRandom(index + 2203);
        const secondarySeed = seededRandom(index + 2381);
        const organicOffsetX = (
          Math.sin(sample.y * 0.12 + sample.x * 0.025) * 1.05
        ) + (outlineSeed - 0.5) * 1.4;
        const organicOffsetY = (
          Math.sin(sample.x * 0.047 + sample.y * 0.018) * 1.2
        ) + (secondarySeed - 0.5) * 1.4;
        outlinePositions[positionIndex] = (
          targetData.localLeft + sample.x / targetData.scale
        ) - width / 2 + organicOffsetX;
        outlinePositions[positionIndex + 1] = height / 2 - (
          targetData.localTop + sample.y / targetData.scale
        ) + organicOffsetY;
        outlinePositions[positionIndex + 2] = 0;
        outlineSeeds[index] = outlineSeed;
      }
      const outlineGeometry = new THREE.BufferGeometry();
      outlineGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(outlinePositions, 3),
      );
      outlineGeometry.setAttribute(
        "aSeed",
        new THREE.BufferAttribute(outlineSeeds, 1),
      );
      const outlineMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uPointScale: { value: isMobile ? 0.72 : 1 },
          uMorph: { value: currentMorph },
          uTime: { value: 0 },
          uExchangeAge: { value: 0 },
          uPixelRatio: {
            value: renderer.getPixelRatio(),
          },
          uMouse: { value: pointerWorld },
          uPointerStrength: { value: 0 },
        },
        vertexShader: outlineParticleVertexShader,
        fragmentShader: outlineParticleFragmentShader,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.NormalBlending,
      });
      const outlinePoints = new THREE.Points(
        outlineGeometry,
        outlineMaterial,
      );
      outlinePoints.frustumCulled = false;
      scene.add(outlinePoints);

      simulation = {
        gpu,
        positionVariable,
        velocityVariable,
        fieldTexture,
        targetTexture,
        material,
        points,
        outlineMaterial,
        outlinePoints,
      };
    };

    const glyphMetricsContext = document.createElement("canvas").getContext("2d");

    const getLayoutTopY = (element: HTMLElement) => {
      const bounds = element.getBoundingClientRect();
      const computed = getComputedStyle(element);
      const translateParts = computed.translate.split(/\s+/);
      const translateY = Number.parseFloat(translateParts[1] ?? "0");
      const transformY = computed.transform === "none"
        ? 0
        : new DOMMatrixReadOnly(computed.transform).m42;
      return bounds.top
        - (Number.isFinite(translateY) ? translateY : 0)
        - transformY;
    };

    const getGlyphCenterOffsetY = (element: HTMLElement) => {
      const bounds = element.getBoundingClientRect();
      if (!glyphMetricsContext) return bounds.height / 2;

      const computed = getComputedStyle(element);
      glyphMetricsContext.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
      const metrics = glyphMetricsContext.measureText(element.textContent ?? "");
      const actualAscent = metrics.actualBoundingBoxAscent;
      const actualDescent = metrics.actualBoundingBoxDescent;
      const fontAscent = metrics.fontBoundingBoxAscent || actualAscent;
      const fontDescent = metrics.fontBoundingBoxDescent || actualDescent;
      const lineHeight = Number.parseFloat(computed.lineHeight);
      const leading = (
        lineHeight - fontAscent - fontDescent
      ) / 2;
      const baseline = leading + fontAscent;
      return baseline + (actualDescent - actualAscent) / 2;
    };

    const applySize = (forceRebuild = false) => {
      const sectionBounds = section.getBoundingClientRect();
      const effectBounds = root.getBoundingClientRect();
      const nextWidth = Math.max(1, sectionBounds.width);
      const nextHeight = Math.max(1, effectBounds.height);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, nextWidth <= 768 ? 2 : 1.25);
      stageStartY = window.scrollY + stage.getBoundingClientRect().top;
      // Keep the running particle field when a resize does not change its size.
      if (!forceRebuild && simulation && nextWidth === width && nextHeight === height
        && pixelRatio === renderer.getPixelRatio()) return;
      width = nextWidth;
      height = nextHeight;
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);
      camera.aspect = width / height;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(height / (2 * cameraZ)));
      camera.updateProjectionMatrix();
      const viewportWidth = window.innerWidth;
      const titleSpreadDistance = reducedMotion
        ? 0
        : viewportWidth <= 768
          ? Math.min(24, viewportWidth * 0.04)
          : Math.min(56, Math.max(28, viewportWidth * 0.03));
      titleSpreadDepth = reducedMotion ? 0 : viewportWidth <= 768 ? 8 : 10;
      const accentCenter = getLayoutTopY(accentLine)
        + getGlyphCenterOffsetY(accentLine);
      firstGatherOffset = accentCenter
        - (
          getLayoutTopY(firstLine)
          + getGlyphCenterOffsetY(firstLine)
        );
      thirdGatherOffset = accentCenter
        - (
          getLayoutTopY(thirdLine)
          + getGlyphCenterOffsetY(thirdLine)
        );
      setupSimulation();
      title.style.setProperty("--hero-spread-x", `${titleSpreadDistance}px`);
    };

    const resize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => applySize());
    };

    const handlePointer = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      const bounds = section.getBoundingClientRect();
      const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      pointerTargetStrength = inside ? 1 : 0;
      if (!inside) return;
      pointerAnchorWorld.set(
        event.clientX - bounds.left - width / 2,
        height / 2 - (event.clientY - bounds.top),
        0,
      );
      if (!pointerInitialized) {
        pointerWorld.copy(pointerAnchorWorld);
        pointerInitialized = true;
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) pointerTargetStrength = 0;
    };

    const releasePointer = () => {
      pointerTargetStrength = 0;
    };

    const handleScroll = () => {
      if (reducedMotion) return;
      const nextScrollY = Math.max(0, window.scrollY);
      // Direction triggers playback; distance never controls animation progress.
      if (nextScrollY <= stageStartY || nextScrollY < lastScrollY) {
        morphTarget = 0;
      } else if (nextScrollY > lastScrollY) {
        morphTarget = 1;
      }
      lastScrollY = nextScrollY;
    };

    const render = (now: number) => {
      if (disposed) return;
      const elapsed = (now - startedAt) / 1000;
      const frameSeconds = Math.min(0.05, Math.max(0, (now - lastFrameAt) / 1000));
      const delta = Math.min(1.5, Math.max(0.3, frameSeconds * 60));
      lastFrameAt = now;
      if (reducedMotion) {
        currentMorph = 1;
      } else {
        const returningToField = morphTarget < currentMorph;
        const morphRate = returningToField ? 3.1 : 2.25;
        const morphEase = 1 - Math.exp(-frameSeconds * morphRate);
        currentMorph += (morphTarget - currentMorph) * morphEase;
        if (Math.abs(morphTarget - currentMorph) < 0.001) currentMorph = morphTarget;
      }
      if (morphTarget >= 1 && currentMorph >= 0.86) {
        if (exchangeStartedAt === null) exchangeStartedAt = elapsed;
      } else if (morphTarget < 1 || currentMorph < 0.78) {
        exchangeStartedAt = null;
      }
      const exchangeAge = exchangeStartedAt === null
        ? 0
        : Math.max(0, elapsed - exchangeStartedAt);
      const accentFadeProgress = THREE.MathUtils.clamp(
        (currentMorph - 0.08) / 0.54,
        0,
        1,
      );
      const titleGatherEase = currentMorph
        * currentMorph
        * (3 - 2 * currentMorph);
      const titleSpread = 1 - titleGatherEase;
      title.style.setProperty(
        "--hero-first-y",
        `${-titleSpreadDepth * titleSpread + firstGatherOffset * titleGatherEase}px`,
      );
      title.style.setProperty(
        "--hero-third-y",
        `${titleSpreadDepth * titleSpread + thirdGatherOffset * titleGatherEase}px`,
      );
      const accentFadeEase = accentFadeProgress
        * accentFadeProgress
        * (3 - 2 * accentFadeProgress);
      accentLine.style.setProperty(
        "--hero-accent-opacity",
        `${1 - accentFadeEase}`,
      );
      if (!bottomGathered && morphTarget >= 1 && currentMorph >= 0.36) {
        bottomGathered = true;
        window.clearTimeout(bottomLinkRestoreTimer);
        section.dataset.heroGathered = "true";
        bottomLink?.setAttribute("tabindex", "-1");
      } else if (bottomGathered && morphTarget < 1) {
        bottomGathered = false;
        delete section.dataset.heroGathered;
        bottomLinkRestoreTimer = window.setTimeout(() => {
          bottomLink?.removeAttribute("tabindex");
        }, 420);
      }
      if (pointerInitialized) {
        pointerTargetWorld.copy(pointerAnchorWorld);
        pointerTargetWorld.x += Math.sin(elapsed * 0.53) * 9
          + Math.sin(elapsed * 0.29 + 1.2) * 5;
        pointerTargetWorld.y += Math.cos(elapsed * 0.47 + 0.4) * 8
          + Math.sin(elapsed * 0.31) * 4;
        // Exponential following preserves the same settling time across refresh rates.
        pointerWorld.lerp(pointerTargetWorld, 1 - Math.exp(-pointerFollowRate * frameSeconds));
      }
      const pointerStrengthRate = pointerTargetStrength > pointerStrength ? 5 : 2.4;
      pointerStrength += (pointerTargetStrength - pointerStrength)
        * (1 - Math.exp(-pointerStrengthRate * frameSeconds));

      if (simulation) {
        const positionUniforms = simulation.positionVariable.material.uniforms;
        const velocityUniforms = simulation.velocityVariable.material.uniforms;
        positionUniforms.uDelta.value = delta;
        velocityUniforms.uMorph.value = currentMorph;
        velocityUniforms.uReturnStrength.value = morphTarget < currentMorph
          ? 1
          : 0;
        velocityUniforms.uTime.value = elapsed;
        velocityUniforms.uDelta.value = delta;
        velocityUniforms.uPointerStrength.value = pointerStrength;
        simulation.gpu.compute();
        simulation.material.uniforms.uPositionTexture.value = simulation.gpu.getCurrentRenderTarget(simulation.positionVariable).texture;
        simulation.material.uniforms.uVelocityTexture.value = simulation.gpu.getCurrentRenderTarget(simulation.velocityVariable).texture;
        simulation.material.uniforms.uMorph.value = currentMorph;
        const particleIntroProgress = THREE.MathUtils.clamp(
          (elapsed - 0.12) / 2.88,
          0,
          1,
        );
        simulation.material.uniforms.uIntro.value = reducedMotion
          ? 1
          : particleIntroProgress;
        simulation.material.uniforms.uTime.value = elapsed;
        simulation.material.uniforms.uExchangeAge.value = exchangeAge;
        simulation.material.uniforms.uPointerStrength.value = pointerStrength;
        simulation.outlineMaterial.uniforms.uMorph.value = currentMorph;
        simulation.outlineMaterial.uniforms.uTime.value = elapsed;
        simulation.outlineMaterial.uniforms.uExchangeAge.value = exchangeAge;
        simulation.outlineMaterial.uniforms.uPointerStrength.value =
          pointerStrength;
      }

      composer.render();
      if (!reducedMotion && visible) frame = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion) {
        lastFrameAt = performance.now();
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(render);
      }
    });

    applySize();
    handleScroll();
    observer.observe(section);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("pointerout", handlePointerOut, { passive: true });
    section.addEventListener("pointerleave", releasePointer, { passive: true });
    window.addEventListener("blur", releasePointer);
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (document.fonts.status !== "loaded") {
      void document.fonts.ready.then(() => {
        if (!disposed) applySize(true);
      });
    }
    render(performance.now());

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerout", handlePointerOut);
      section.removeEventListener("pointerleave", releasePointer);
      window.removeEventListener("blur", releasePointer);
      window.removeEventListener("scroll", handleScroll);
      accentLine.style.removeProperty("--hero-accent-opacity");
      window.clearTimeout(bottomLinkRestoreTimer);
      delete section.dataset.heroGathered;
      bottomLink?.removeAttribute("tabindex");
      disposeSimulation();
      composer.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.heroEffect} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.heroEffectCanvas} />
    </div>
  );
}
