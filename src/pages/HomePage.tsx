import { Seo } from '../components/layout/Seo'
import { About } from '../components/sections/About'
import { BtsOverview } from '../components/sections/BtsOverview'
import { Contact } from '../components/sections/Contact'
import { Experience } from '../components/sections/Experience'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import { Veille } from '../components/sections/Veille'

export function HomePage() {
  return (
    <>
      <Seo />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <BtsOverview />
      <Veille />
      <Contact />
    </>
  )
}
