"use client"

import { motion } from "framer-motion"
import {
    Building2,
    Zap,
    Shield,
    Rocket,
    Globe,
    Star,
    Crown,
    Diamond,
    Sparkles,
    Target,
    Briefcase,
    Award
} from "lucide-react"

const companies = [
    { id: 1, name: "TechFlow", icon: Building2 },
    { id: 2, name: "Innovate", icon: Zap },
    { id: 3, name: "SecureCore", icon: Shield },
    { id: 4, name: "RocketLabs", icon: Rocket },
    { id: 5, name: "GlobalTech", icon: Globe },
    { id: 6, name: "StarCorp", icon: Star },
    { id: 7, name: "CrownSoft", icon: Crown },
    { id: 8, name: "DiamondSys", icon: Diamond },
    { id: 9, name: "SparkleInc", icon: Sparkles },
    { id: 10, name: "TargetPro", icon: Target },
    { id: 11, name: "BizFlow", icon: Briefcase },
    { id: 12, name: "AwardTech", icon: Award }
]

export default function TestimonialCarousel() {
    return (
        <section className="py-8 md:py-12 bg-white">
            <div className="mx-auto max-w-7xl px-4">
                <div className="text-center mb-12">
                    <p className="text-ash font-semibold text-sm md:text-base mb-8">
                        Already chosen by the world leaders
                    </p>
                </div>

                {/* Horizontal scrolling carousel */}
                <div className="relative overflow-hidden">
                    <motion.div
                        className="flex gap-8 md:gap-12"
                        animate={{
                            x: [0, -100 * companies.length]
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 20,
                                ease: "linear"
                            }
                        }}
                        style={{
                            width: `${200 * companies.length}px`
                        }}
                    >
                        {/* First set of companies */}
                        {companies.map((company) => {
                            const IconComponent = company.icon
                            return (
                                <div
                                    key={`first-${company.id}`}
                                    className="flex items-center gap-3 flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity duration-300"
                                >
                                    <IconComponent className="w-8 h-8 text-gray-400" />
                                    <span className="text-gray-600 font-medium text-lg whitespace-nowrap">
                                        {company.name}
                                    </span>
                                </div>
                            )
                        })}

                        {/* Duplicate set for seamless loop */}
                        {companies.map((company) => {
                            const IconComponent = company.icon
                            return (
                                <div
                                    key={`second-${company.id}`}
                                    className="flex items-center gap-3 flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity duration-300"
                                >
                                    <IconComponent className="w-8 h-8 text-gray-400" />
                                    <span className="text-gray-600 font-medium text-lg whitespace-nowrap">
                                        {company.name}
                                    </span>
                                </div>
                            )
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
