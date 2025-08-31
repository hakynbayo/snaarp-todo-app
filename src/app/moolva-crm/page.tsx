// app/page.tsx

import Header from "@/components/features/MoolvaBulkEmail/Header";
import Hero from "@/components/features/MoolvaCrm/Hero";
import TestimonialCarousel from "@/components/features/home/TestimonialCarousel";
import PowerfulTools from "@/components/features/MoolvaCrm/PowerfulTools";
import SmarterWork from "@/components/features/MoolvaCrm/SmarterWork";
import Pricing from "@/components/features/MoolvaCrm/Pricing";
import ForEveryTeam from "@/components/features/MoolvaCrm/ForEveryTeam";
import Testimonials from "@/components/features/MoolvaCrm/Testimonials";
import Integration from "@/components/features/MoolvaCrm/Integration";
import LoyalCustomers from "@/components/features/MoolvaCrm/LoyalCustomers";
import CrmFooter from "@/components/features/MoolvaCrm/CrmFooter";

export default function Home() {
    return (
        <main>
            <Header />
            {/* Rest of your landing page content */}
            <Hero />
            <TestimonialCarousel />
            <SmarterWork />
            <PowerfulTools />
            <Pricing />
            <ForEveryTeam />
            <Testimonials />
            <Integration />
            <LoyalCustomers />
            <CrmFooter />
        </main>
    )
}