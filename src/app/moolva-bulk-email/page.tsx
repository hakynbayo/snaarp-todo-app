// app/page.tsx

import Benefits from "@/components/features/MoolvaBulkEmail/Benefits";
import BulkFooter from "@/components/features/MoolvaBulkEmail/BulkFooter";
import CallToAction from "@/components/features/MoolvaBulkEmail/CallToAction";
import EmailJourney from "@/components/features/MoolvaBulkEmail/EmailJourney";
import FAQ from "@/components/features/MoolvaBulkEmail/FAQ";
import Features from "@/components/features/MoolvaBulkEmail/Features";
import Header from "@/components/features/MoolvaBulkEmail/Header";
import Hero from "@/components/features/MoolvaBulkEmail/HeroSection";
import Integration from "@/components/features/MoolvaBulkEmail/Integration";
import Testimonials from "@/components/features/MoolvaBulkEmail/Testimonials";
import TestimonialCarousel from "@/components/features/home/TestimonialCarousel";

export default function Home() {
    return (
        <main>
            <Header />
            {/* Rest of your landing page content */}
            <Hero />
            <TestimonialCarousel />
            <Features />
            <EmailJourney />
            <Benefits />
            <Integration />
            <FAQ />
            <Testimonials />
            <CallToAction />
            <BulkFooter />
        </main>
    )
}