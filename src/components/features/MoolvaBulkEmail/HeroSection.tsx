"use client"

import { ArrowRight, Check, Mail } from "lucide-react"
import { Button } from "../../ui/button"
import { motion } from "framer-motion"
import { HeroGraphic } from "./HeroGraphic"
// import Image from "next/image"

export default function Hero() {
    const features = [
        { name: "Campaigns", icon: Check },
        { name: "Automation", icon: Check },
        { name: "Analytics", icon: Check }
    ]

    return (
        <div className="bg-gray-50 min-h-screen pt-20">
            <div className="mx-auto max-w-7xl px-6 py-16">
                {/* Hero Content */}
                <div className="text-center max-w-4xl mx-auto">
                    {/* Main Headline */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                            Smarter Bulk{" "}
                            <span className="inline-flex items-center gap-3">
                                <Mail className="w-12 h-12 md:w-16 md:h-16 bg-gray-800 text-white p-3 rounded-lg" />
                                Email
                            </span>
                        </h1>
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mt-2">
                            for Modern Businesses
                        </h2>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
                    >
                        Design, send, and track powerful campaigns that connect with your
                        audience and grow your brand - all from one platform.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mb-12"
                    >
                        <Button
                            size="lg"
                            className="bg-gradient-to-b from-[#5C5C5C] to-[#292929] hover:bg-gray-900 text-white rounded-full p-4 text-lg font-medium flex items-center gap-3 mx-auto"
                        >
                            Get Started
                            <span className='bg-white rounded-full'>
                                <ArrowRight className="w-5 h-5 text-black" />
                            </span>
                        </Button>
                    </motion.div>

                    {/* Feature Checkmarks */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex justify-center items-center gap-8 mb-16"
                    >
                        {features.map((feature) => (
                            <div key={feature.name} className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-green-600" />
                                <span className="text-gray-700 font-medium">{feature.name}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Dashboard Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="relative max-w-6xl mx-auto"
                >
                    {/* <div className="bg-white rounded-2xl shadow-2xl overflow-hidden"> */}
                    {/* Dashboard Header */}


                    {/* Dashboard Content */}
                    <HeroGraphic
                        src="/images/bulk/hero.png"
                        alt="Email analytics dashboard preview"
                        className="mt-14"
                    />
                    {/* </div> */}
                </motion.div>
                {/* Soft background glow */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 -z-10 top-0 h-[60vh] bg-gradient-to-b from-foreground/[0.04] via-transparent to-transparent"
                />
            </div>
        </div>
    )
}


