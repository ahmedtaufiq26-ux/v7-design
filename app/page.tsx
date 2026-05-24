import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ClientLogosSection } from "@/components/client-logos-section"
import { PricingSection } from "@/components/pricing-section"
import { PhotographySection } from "@/components/photography-section"
import { WebsiteSection } from "@/components/website-section"
import { FAQSection } from "@/components/faq-section"
import { RegistrationForm } from "@/components/registration-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      {/* Fixed Header */}
      <Header />
      
      <main className="min-h-screen">
        {/* Section 1 - Hero */}
        <HeroSection />
        
        {/* Section 2 - Client Logos Carousel */}
        <ClientLogosSection />
        
        {/* Section 3 - Marketing Management Pricing */}
        <PricingSection />
        
        {/* Section 4 - Photography / Content Production */}
        <PhotographySection />
        
        {/* Section 5 - Website Building */}
        <WebsiteSection />
        
        {/* Section 6 - FAQ */}
        <FAQSection />
        
        {/* Section 7 - Registration Form */}
        <RegistrationForm />
        
        {/* Footer */}
        <Footer />
      </main>
    </>
  )
}
