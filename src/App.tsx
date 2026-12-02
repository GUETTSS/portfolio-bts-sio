import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { RouterProvider } from 'react-router/dom'
import { router } from './router'

/**
 * Racine de l'application.
 * - LazyMotion : charge uniquement les fonctions d'animation utilisées (bundle allégé).
 * - MotionConfig : respecte la préférence système « réduire les animations ».
 */
export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  )
}
