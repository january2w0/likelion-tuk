import { AmbientParticles } from "@/components/ui/ambient-particles"
import styles from "../design-system.module.css"

export function DesignSystemParticles() {
  return (
    <AmbientParticles
      className={styles.heroParticles}
      canvasClassName={styles.heroParticlesCanvas}
    />
  )
}
