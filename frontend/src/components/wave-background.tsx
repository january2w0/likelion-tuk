"use client"

import { useEffect, useRef, useCallback } from "react"
import * as THREE from "three"

/* ═══════════════════════════════════════════════════════════
   WaveBackground — Three.js WebGL 파도 메쉬 배경
   
   디자인 시스템 토큰 연동:
   - 브랜드 5색 블루톤 팔레트 기반 컬러링
   - --duration / --ease 토큰과 동일한 물리 모델 적용
   - prefers-reduced-motion 존중
   
   성능 최적화:
   - IntersectionObserver 기반 가시 영역 렌더링
   - devicePixelRatio 제한 (max 1.5)
   - PlaneGeometry 128×128 세그먼트
   ═══════════════════════════════════════════════════════════ */

/* ── 브랜드 컬러 (디자인 시스템 토큰 기반) ── */
const BRAND_COLORS = {
  deepSapphire: new THREE.Color(0x0066cc),   // --chart-5: oklch(0.48 0.31 245)
  primary:      new THREE.Color(0x0ea5e9),   // --primary: oklch(0.78 0.23 220)
  crystalIce:   new THREE.Color(0x67e8f9),   // --chart-1: oklch(0.88 0.07 205)
}

/* ── GLSL 셰이더 ── */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseInfluence;
  
  varying float vElevation;
  varying vec2 vUv;
  varying float vDistToMouse;
  
  /* 다중 사인파 조합 — 다방향 해양 파도 시뮬레이션
     각 파도가 서로 다른 방향으로 전파되어 일방향 흐름 방지
     비정수 주파수 비율로 반복 패턴 제거 → 유기적 느낌 */
  float waveHeight(vec2 pos, float time) {
    float h = 0.0;
    
    /* 주 파도 — 서로 반대 방향의 넓은 스웰 */
    h += sin(pos.x * 0.8 + time * 0.6) * 0.35;        /* → 좌측 이동 */
    h += sin(pos.x * 0.65 - time * 0.45) * 0.28;       /* ← 우측 이동 (반대) */
    h += sin(pos.y * 0.7 + time * 0.5) * 0.25;         /* ↑ 전방 이동 */
    
    /* 교차 파도 — 다양한 대각선 방향 */
    h += sin((pos.x + pos.y) * 0.53 + time * 0.55) * 0.18;   /* ↗ 대각선 */
    h += sin((pos.x - pos.y) * 0.71 - time * 0.4) * 0.16;    /* ↘ 반대 대각 */
    
    /* 회전 좌표 — 30°/60° 비정형 각도 흐름 */
    float rot30x = pos.x * 0.866 + pos.y * 0.5;    /* ~30° 회전 */
    float rot60x = pos.x * 0.5 + pos.y * 0.866;    /* ~60° 회전 */
    h += sin(rot30x * 0.61 - time * 0.35) * 0.20;  /* 30° 방향 역행 */
    h += cos(rot60x * 0.49 + time * 0.3) * 0.15;   /* 60° 방향 순행 */
    
    /* 드리프트 — 느린 대규모 높낮이 변화 (공간감 핵심) */
    h += sin(pos.x * 0.31 - pos.y * 0.47 + time * 0.2) * 0.22;
    h += cos(pos.x * 0.43 + pos.y * 0.29 - time * 0.25) * 0.18;
    
    /* 잔물결 — 미세한 디테일, 각각 다른 방향 */
    h += sin(pos.x * 1.9 + time * 1.1) * 0.08;
    h += sin(pos.y * 2.3 - time * 0.85) * 0.07;
    h += cos((pos.x * 1.3 - pos.y * 1.7) + time * 0.75) * 0.05;
    
    return h;
  }
  
  void main() {
    vUv = uv;
    
    vec3 pos = position;
    
    /* 기본 파도 높이 계산 */
    float wave = waveHeight(pos.xz, uTime);
    
    /* 마우스 영향 — 은은한 추가 왜곡 */
    float distToMouse = length(pos.xz - uMouse * 5.0);
    float mouseWave = uMouseInfluence * exp(-distToMouse * distToMouse * 0.02) * 
                      sin(distToMouse * 1.5 - uTime * 2.0) * 0.6;
    
    pos.y += wave + mouseWave;
    
    vElevation = wave + mouseWave;
    vDistToMouse = distToMouse;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorHigh;
  uniform float uOpacity;
  uniform float uTime;
  
  varying float vElevation;
  varying vec2 vUv;
  varying float vDistToMouse;
  
  void main() {
    /* 높이 기반 3색 그라데이션 보간 — GPU 분기 없는 mix 체인 */
    float normalizedHeight = smoothstep(-1.0, 1.2, vElevation);
    
    float t = clamp(normalizedHeight * 2.0, 0.0, 1.0);
    vec3 lowToMid = mix(uColorDeep, uColorMid, t);
    
    float t2 = clamp((normalizedHeight - 0.5) * 2.0, 0.0, 1.0);
    vec3 color = mix(lowToMid, uColorHigh, t2);
    
    /* 가장자리 페이드아웃 — 배경과 자연스러운 블렌딩 */
    float edgeFadeX = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
    float edgeFadeY = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
    float edgeFade = edgeFadeX * edgeFadeY;
    
    /* 미세한 시간 기반 명도 변화 — 숨쉬는 듯한 느낌 */
    float breathe = 0.9 + 0.1 * sin(uTime * 0.2);
    
    float alpha = uOpacity * edgeFade * breathe;
    
    gl_FragColor = vec4(color, alpha);
  }
`

export default function WaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const materialRef = useRef<THREE.ShaderMaterial | null>(null)
  const animationIdRef = useRef<number>(0)
  const isVisibleRef = useRef(true)
  const mouseRef = useRef({ x: 0, y: 0 })
  const mouseTargetRef = useRef({ x: 0, y: 0 })
  const reducedMotionRef = useRef(false)

  /* 마우스 이벤트 핸들러 — NDC 좌표로 변환 */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseTargetRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    /* ── prefers-reduced-motion 감지 ── */
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    reducedMotionRef.current = motionQuery.matches
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches
    }
    motionQuery.addEventListener("change", handleMotionChange)

    /* ── Three.js 초기화 ── */
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    })
    const dpr = Math.min(window.devicePixelRatio, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    rendererRef.current = renderer

    const scene = new THREE.Scene()
    sceneRef.current = scene

    /* 카메라 — 위에서 내려다보는 시점으로 파도 전경 표현 */
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 4.5, 6)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    /* ── 파도 메쉬 ── */
    const geometry = new THREE.PlaneGeometry(14, 10, 128, 128)
    geometry.rotateX(-Math.PI / 2)

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uMouseInfluence: { value: 0 },
        uColorDeep: { value: BRAND_COLORS.deepSapphire },
        uColorMid: { value: BRAND_COLORS.primary },
        uColorHigh: { value: BRAND_COLORS.crystalIce },
        uOpacity: { value: 0.45 }, // 초기 선명하고 밝은 투명도로 시작
      },
    })
    materialRef.current = material

    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.y = -1
    scene.add(mesh)

    /* ── 스크롤 트리거 투명도 보간 센서 ── */
    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = 600 // 스크롤 600px 지점에서 완전히 은은한 복귀 수렴
      const startOpacity = 0.45 // 초기 밝은 선명도
      const endOpacity = 0.18 // 원래의 은은한 기본 캔버스 밝기
      
      const newOpacity = startOpacity - (startOpacity - endOpacity) * Math.min(scrollY / maxScroll, 1)
      if (material.uniforms.uOpacity.value !== newOpacity) {
        material.uniforms.uOpacity.value = newOpacity
      }
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll() // 마운트 시 최초 실행

    /* ── 리사이즈 핸들러 ── */
    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener("resize", handleResize)

    /* ── 마우스 이벤트 ── */
    window.addEventListener("mousemove", handleMouseMove)

    /* ── IntersectionObserver — 가시 영역 렌더링 최적화 ── */
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
      },
      { threshold: 0 }
    )
    observer.observe(canvas)

    /* ── 애니메이션 루프 ── */
    const clock = new THREE.Clock()

    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate)

      if (!isVisibleRef.current || reducedMotionRef.current) return

      const elapsed = clock.getElapsedTime()
      material.uniforms.uTime.value = elapsed

      /* 마우스 lerp — 부드러운 추적 (디자인 시스템 ease-spring 물리 모델 반영) */
      const lerpFactor = 0.035
      mouseRef.current.x += (mouseTargetRef.current.x - mouseRef.current.x) * lerpFactor
      mouseRef.current.y += (mouseTargetRef.current.y - mouseRef.current.y) * lerpFactor

      material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y)

      /* 마우스가 움직이면 영향력 서서히 증가, 멈추면 감소 */
      const mouseDelta = Math.abs(mouseTargetRef.current.x - mouseRef.current.x) +
                          Math.abs(mouseTargetRef.current.y - mouseRef.current.y)
      const targetInfluence = Math.min(mouseDelta * 15, 1)
      material.uniforms.uMouseInfluence.value +=
        (targetInfluence - material.uniforms.uMouseInfluence.value) * 0.05

      renderer.render(scene, camera)
    }

    animate()

    /* ── 클린업 ── */
    return () => {
      cancelAnimationFrame(animationIdRef.current)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      motionQuery.removeEventListener("change", handleMotionChange)
      observer.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [handleMouseMove])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
    />
  )
}
