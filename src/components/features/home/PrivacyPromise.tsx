"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Shield, Database, Lock } from "lucide-react"
import { Button } from "../../ui/button"

const privacyFeatures = [
    {
        id: 1,
        icon: Shield,
        title: "We Don't Sell Your Data",
        description: "Moolva exists to serve you not advertisers. Your business information will never be sold, traded, or shared with third parties.",
        color: "text-blue-600"
    },
    {
        id: 2,
        icon: Database,
        title: "You Own Your Information",
        description: "Every invoice, email, and contact in Moolva belongs to you. We store it securely, and you can export or delete it at any time.",
        color: "text-blue-600"
    },
    {
        id: 3,
        icon: Lock,
        title: "Secure by Design",
        description: "From end-to-end encryption to strict access controls, Moolva is built to keep your data safe from prying eyes.",
        color: "text-purple-600"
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

const laptopVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut",
            delay: 0.3
        }
    }
}

export default function PrivacyPromise() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    <motion.div
                        className="inline-block mb-4"
                        variants={itemVariants}
                    >
                        <span className="inline-block bg-gradient-to-r from-white to-[#EBF5FF] shadow-md px-4 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-medium text-blue">
                            Moolva Privacy Promise
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-primary max-w-3xl leading-tight mb-3 sm:mb-4 mx-auto px-4"
                        variants={itemVariants}
                    >
                        Your Data. Your Business. Your Control.
                    </motion.h2>
                </motion.div>

                {/* Privacy Features */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={containerVariants}
                >
                    {privacyFeatures.map((feature) => {
                        const IconComponent = feature.icon
                        return (
                            <motion.div
                                key={feature.id}
                                className="text-center group"
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="mb-6 flex justify-center">
                                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                                        <IconComponent className={`w-8 h-8 ${feature.color}`} />
                                    </div>
                                </div>

                                <h3 className="font-semibold text-gray-900 text-lg mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        )
                    })}
                </motion.div>

                {/* Laptop Mockup */}
                <motion.div
                    className="relative mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={laptopVariants}
                >
                    <div className="bg-gradient-to-br from-[#A6E3E3] to-[#A6E3E300] rounded-3xl p-8 md:p-16 overflow-hidden relative">
                        {/* Bubble 1 */}
                        <motion.div
                            className="absolute top-8 left-8 w-16 h-16 bg-white/20 rounded-full"
                            animate={{
                                y: [0, -20, 0],
                                scale: [1, 1.1, 1],
                                opacity: [0.3, 0.6, 0.3],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0
                            }}
                        />

                        {/* Bubble 2 */}
                        <motion.div
                            className="absolute bottom-12 right-12 w-60 h-60 bg-white/15 rounded-full"
                            animate={{
                                y: [0, -30, 0],
                                scale: [1, 1.2, 1],
                                opacity: [0.2, 0.5, 0.2],
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 2
                            }}
                        />

                        <div className="flex justify-center relative z-10">
                            <motion.div
                                className="relative max-w-2xl w-full"
                                animate={{
                                    y: [0, -5, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <Image
                                    src="/images/big-laptop.png" // Replace with your laptop image path
                                    alt="Moolva Privacy Dashboard"
                                    width={852}
                                    height={530}
                                    className="w-full h-auto drop-shadow-2xl"
                                    placeholder="blur"
                                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                />
                            </motion.div>
                        </div>
                    </div>
                </motion.div>


                {/* CTA Buttons */}
                <motion.div
                    className="flex gap-3 sm:gap-4 justify-center mt-12 sm:mt-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={containerVariants}
                >
                    <motion.div variants={itemVariants}>
                        <Button
                            size="lg"
                            className="bg-gray-800 shadow-sm hover:bg-gray-900 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-sm text-sm sm:text-base"
                        >
                            TRY FOR FREE →
                        </Button>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Button
                            variant="outline"
                            size="lg"
                            className="text-primary shadow-sm hover:text-gray-900 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base"
                        >
                            WATCH PRIVACY VIDEO
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}