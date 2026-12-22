import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UseCases from './components/UseCases';
import WriteSection from './components/WriteSection';
import Awards from './components/Awards';
import Testimonial from './components/Testimonial';
import PlanSection from './components/PlanSection';
import OrganizeSection from './components/OrganizeSection';
import CustomizationSection from './components/CustomizationSection';
import CommunitySection from './components/CommunitySection';
import PricingSection from './components/PricingSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111113]">
      <Navbar />
      <main>
        <Hero />
        <UseCases />
        <WriteSection />
        <Awards />
        <Testimonial
          align="left"
          quote="I can make my notes not only functional but visually pleasing — which really motivates me to stay organized."
          author="Amity"
          location="Israel"
          avatar="/images/person-amity.jpg"
        />
        <PlanSection />
        <OrganizeSection />
        <Testimonial
          align="right"
          quote="Folio is the one tool you need for everything — effortless organisation, smooth navigation, and a workspace that adapts to your needs."
          author="Deanna"
          avatar="/images/person-anil.jpg"
        />
        <CustomizationSection />
        <Testimonial
          align="left"
          quote="Folio is way more functional than Apple or Google Notes while being much easier to use than Notion."
          author="Leo"
          avatar="/images/person-sagar.jpg"
        />
        <CommunitySection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

