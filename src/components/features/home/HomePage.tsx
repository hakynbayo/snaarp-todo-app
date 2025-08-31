"use client"

import { motion } from "framer-motion"
import Hero from "./Hero"
import TestimonialCarousel from "./TestimonialCarousel"
// import Parallax from "../../common/Parallax"
import HeroVisual from "./HeroVisual"
import ToolsYouNeed from "./ToolsYouNeed"
import BusinessSuite from "./BusinessSuite"
import ProductivityEdge from "./ProductivityEdge"
import AIAtWork from "./AIAtWork"
import PrivacyPromise from "./PrivacyPromise"
import CallToAction from "./CallToAction"

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
            delayChildren: 0.2
        }
    }
}

const heroVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut"
        }
    }
}

const visualVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.9 },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut"
        }
    }
}

export default function HomePage() {
    return (
        <section className="w-full bg-white">
            <motion.div
                className="grid grid-cols-1 items-center gap-4 lg:grid-cols-5 px-4 md:px-12 lg:px-24 "
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.div
                    className="lg:col-span-2"
                    variants={heroVariants}
                >
                    <Hero />
                </motion.div>
                <motion.div
                    className="lg:col-span-3"
                    variants={visualVariants}
                >
                    <HeroVisual />
                </motion.div>
            </motion.div>
            <TestimonialCarousel />
            <ToolsYouNeed />
            <BusinessSuite />
            <ProductivityEdge />
            <AIAtWork />
            <PrivacyPromise />
            <CallToAction />
        </section>
    )
}


