"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Users, BarChart3 } from "lucide-react"
import { Button } from "../../ui/button"
import { useState } from "react"

const features = [
    {
        id: 1,
        icon: Users,
        title: "For Teams",
        description: "Moolva's AI Assistant streamlines your day from drafting instant email replies to scheduling meetings and tracking tasks so your team can focus on the work that matters.",
        color: "text-blue-600",
        imagePath: "/images/MacbookPro.svg" // Replace with your teams image
    },
    {
        id: 2,
        icon: BarChart3,
        title: "For Managers",
        description: "Get real-time insights, project updates, and performance summaries without digging through reports. Moolva AI delivers the right information, right when you need it.",
        color: "text-blue-600",
        imagePath: "/images/navigation.png" // Replace with your managers image
    }
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
}

const ringsVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut",
            delay: 0.3
        }
    }
}

export default function AIAtWork() {
    const [activeFeature, setActiveFeature] = useState(0)

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        {/* Header */}
                        <motion.div className="mb-12" variants={itemVariants}>
                            <div className="inline-block mb-4">
                                <span className="inline-block bg-gradient-to-r from-white to-[#EBF5FF] shadow-md px-4 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-medium text-blue">
                                    Moolva AI at Work
                                </span>
                            </div>

                            <h2
                                className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-primary max-w-3xl leading-tight mb-3 sm:mb-4 mx-auto px-4"
                            >
                                Smarter Decisions. Faster Actions.
                            </h2>
                        </motion.div>

                        {/* Features */}
                        <div className="space-y-6 mb-12">
                            {features.map((feature, index) => {
                                const IconComponent = feature.icon
                                const isActive = activeFeature === index
                                return (
                                    <motion.div
                                        key={feature.id}
                                        className={`group cursor-pointer p-4 rounded-lg transition-all duration-300 ${isActive ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'
                                            }`}
                                        variants={itemVariants}
                                        onClick={() => setActiveFeature(index)}
                                        whileHover={{ x: 5 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0">
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${isActive ? 'bg-blue-600' : 'bg-blue-100 group-hover:bg-blue-200'
                                                    }`}>
                                                    <IconComponent className={`w-5 h-5 ${isActive ? 'text-white' : feature.color
                                                        }`} />
                                                </div>
                                            </div>
                                            <div>
                                                <h3 className={`font-semibold text-lg mb-3 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-900'
                                                    }`}>
                                                    {feature.title}
                                                </h3>
                                                <p className="text-gray-600 leading-relaxed text-sm">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>

                        {/* CTA Button */}
                        <motion.div variants={itemVariants}>
                            <Button
                                size="lg"
                                className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-sm mx-auto"
                            >
                                EXPERIENCE MOOLVA →
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Concentric Rings with Images */}
                    <motion.div
                        className="relative flex items-center justify-center"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={ringsVariants}
                    >
                        {/* Outer Ring */}
                        <motion.div
                            className="absolute w-96 h-96 border-2 border-blue-200 rounded-full"
                            animate={{
                                rotate: [0, 360],
                                scale: [1, 1.05, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                            }}
                        />

                        {/* Middle Ring */}
                        <motion.div
                            className="absolute w-80 h-80 border-2 border-blue-300 rounded-full"
                            animate={{
                                rotate: [360, 0],
                                scale: [1, 1.03, 1]
                            }}
                            transition={{
                                rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                            }}
                        />

                        {/* Inner Ring */}
                        <motion.div
                            className="absolute w-64 h-64 border-2 border-blue-400 rounded-full"
                            animate={{
                                rotate: [0, 360],
                                scale: [1, 1.02, 1]
                            }}
                            transition={{
                                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                            }}
                        />

                        {/* Center Image Container */}
                        <motion.div
                            className="relative w-98 h-98 overflow-hidden flex items-center justify-center"
                            key={activeFeature}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            <Image
                                src={features[activeFeature].imagePath}
                                alt={features[activeFeature].title}
                                width={192}
                                height={192}
                                className="w-full h-full object-contain"
                            // placeholder="blur"
                            // blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                            />
                        </motion.div>

                        {/* Floating Dots */}
                        <motion.div
                            className="absolute top-8 right-8 w-3 h-3 bg-blue-500 rounded-full"
                            animate={{
                                y: [0, -10, 0],
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <motion.div
                            className="absolute bottom-12 left-12 w-2 h-2 bg-purple-500 rounded-full"
                            animate={{
                                x: [0, 8, 0],
                                opacity: [0.3, 0.8, 0.3]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <motion.div
                            className="absolute top-1/3 left-8 w-2 h-2 bg-green-500 rounded-full"
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.4, 1, 0.4]
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}