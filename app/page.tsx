'use client'

import { Loader } from './components/Loader'
import { Navigation } from './components/Navigation'
import { IndexSection } from './components/IndexSection'
import { HeroSection } from './components/HeroSection'
import { PhilosophySection } from './components/PhilosophySection'
import { Marquee } from './components/Marquee'
import { CeoMessageSection } from './components/CeoMessageSection'
import { ServiceSection } from './components/ServiceSection'
import { MembersSection } from './components/MembersSection'
import { RecruitSection } from './components/RecruitSection'
import { CompanySection } from './components/CompanySection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function Home() {
  return (
    <>
      <Loader />
      <Navigation />

      <main>
        <HeroSection />
        <IndexSection />
        <PhilosophySection />
        <Marquee />
        <CeoMessageSection />
        <ServiceSection />
        <MembersSection />
        <RecruitSection />
        <CompanySection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
