import { useEffect, useRef } from 'react'
import { Seo } from '../components/layout/Seo'
import { useTour } from '../components/tour/context'

/** /presentation : lance la visite guidée de l'oral à la première étape (page d'accueil). */
export function TourStartPage() {
  const { start } = useTour()
  const started = useRef(false)
  useEffect(() => {
    if (started.current) return
    started.current = true
    start(0)
  }, [start])
  return <Seo title="Visite guidée" path="/presentation" noIndex />
}
