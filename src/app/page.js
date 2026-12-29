import AboutSection from '@/components/home/AboutSection'
import AvailableOn from '@/components/home/AvailableOn'
import BuiltForBusiness from '@/components/home/BuiltForBusiness'
import ChooseDateSection from '@/components/home/ChooseDateSection'
import DateCategories from '@/components/home/DateCategories'
import DateJourneySection from '@/components/home/DateJourneySection'
import DateShowcase from '@/components/home/DateShowcase'
import FAQSection from '@/components/home/FAQSection'
import HeroSection from '@/components/home/HeroSection'
import HowWeWork from '@/components/home/HowWeWork'
import ProductShowcase from '@/components/home/ProductShowcase'
import ProductSlider from '@/components/home/ProductSlider'
import Testimonials from '@/components/home/Testimonials'
import VideoHero from '@/components/home/VideoHero'
import VideoReels from '@/components/home/VideoReels'
import ScrollVideoSection from '@/components/home/VideoSection'
import WhoWeServe from '@/components/home/WhoWeServe'
import WhyUs from '@/components/home/WhyUs'
import CtaSection from '@/components/layout/CtaSection'
import React from 'react'

export default function page() {
  return (
    <div className=''>
      <VideoHero />
      {/* <HeroSection /> */}
      <DateCategories />
      <ChooseDateSection />
      {/* <CtaSection /> */}
      <DateJourneySection />
      {/* <AboutSection /> */}
      <ProductSlider />
      <DateShowcase />
      <WhyUs />
      <AvailableOn />
      <ScrollVideoSection />
      <HowWeWork />
      <ProductShowcase />
      <WhoWeServe />
      <VideoReels />
      <BuiltForBusiness />
      <FAQSection />
      <Testimonials />
    </div>
  )
}