"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
    Building2,
    User,
    Star,
    Users,
    Settings,
    Monitor,
    Users2,
    Zap,
    TrendingUp
} from "lucide-react"
import { Button } from "../../ui/button"

const stats = [
    {
        icon: Building2,
        value: "50K+",
        label: "Businesses Managed",
        color: "text-blue-600"
    },
    {
        icon: User,
        value: "120K+",
        label: "Active Users",
        color: "text-blue-600"
    },
    {
        icon: Star,
        value: "4.9 Rating",
        label: "Rated by 40,000 Users",
        color: "text-blue-600",
        showStars: true
    },
    {
        icon: Users,
        value: "1 in Every 5",
        label: "Small Businesses Uses Moolva",
        color: "text-blue-600"
    },
    {
        icon: Settings,
        value: "98%",
        label: "Customer Satisfaction",
        color: "text-blue-600"
    }
]

const features = [
    {
        icon: Monitor,
        title: "Unified Dashboard",
        description: "Access accounting, HR, CRM, and more — all from a single, streamlined platform.",
        bgColor: "bg-blue-600"
    },
    {
        icon: Users2,
        title: "Seamless Collaboration",
        description: "Connect your team with integrated chat, email, and calendar tools.",
        bgColor: "bg-blue-600"
    },
    {
        icon: Zap,
        title: "Smart Automation",
        description: "Automate invoices, reminders, and workflows to save time and reduce errors.",
        bgColor: "bg-blue-600"
    },
    {
        icon: TrendingUp,
        title: "Scalable for Growth",
        description: "From startups to enterprises, Moolva adapts as your business expands.",
        bgColor: "bg-blue-600"
    }
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
}

const phoneVariants = {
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

const featureVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
}

export default function BusinessSuite() {
    return (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    className="text-center mb-12 sm:mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    <motion.div
                        className="inline-block mb-4 bg-gradient-to-r from-white to-[#EBF5FF] shadow-md px-4 sm:px-6 py-2 rounded-lg"
                        variants={itemVariants}
                    >
                        <span className="text-blue font-medium text-xs sm:text-sm">
                            Moolva Suite
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-primary mb-3 sm:mb-4 max-w-4xl mx-auto leading-tight"
                        variants={itemVariants}
                    >
                        Meet the No.1 All-in-One Business Suite
                    </motion.h2>

                    <motion.p
                        className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed px-4"
                        variants={itemVariants}
                    >
                        Run your business smarter with Moolva — the complete platform for finance, communication,
                        scheduling, HR, and customer management. Trusted by thousands of growing businesses to work
                        faster, stay organized, and scale with confidence.
                    </motion.p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={containerVariants}
                >
                    {stats.map((stat, index) => {
                        const IconComponent = stat.icon
                        return (
                            <motion.div
                                key={index}
                                className="text-center group"
                                variants={itemVariants}
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="mb-3 sm:mb-4 flex justify-center">
                                    <IconComponent className={`w-6 h-6 sm:w-8 sm:h-8 ${stat.color}`} />
                                </div>

                                {stat.showStars && (
                                    <div className="flex justify-center gap-1 mb-2">
                                        {[...Array(4)].map((_, i) => (
                                            <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-blue-600 text-blue-600" />
                                        ))}
                                        <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-gray-300 text-gray-300" />
                                    </div>
                                )}

                                <div className="font-bold text-lg sm:text-xl lg:text-2xl text-gray-900 mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm text-gray leading-tight">
                                    {stat.label}
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                    {/* Phone Mockup */}
                    <motion.div
                        className="relative flex justify-center lg:justify-start order-2 lg:order-1"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={phoneVariants}
                    >
                        <div className="relative">
                            {/* Background Circle Image */}
                            <motion.div
                                className="relative w-64 sm:w-80 md:w-96 lg:w-120 h-48 sm:h-60 md:h-72 lg:h-96"
                                animate={{
                                    scale: [1, 1.02, 1],
                                }}
                                transition={{
                                    duration: 6,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <Image
                                    src="/images/circle.svg"
                                    alt="Background Circle"
                                    width={586}
                                    height={586}
                                    className="w-full h-full object-contain"
                                />

                                {/* Phone Image - Centered on Circle */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative w-48 sm:w-56 md:w-64 lg:w-84 h-auto">
                                        <Image
                                            src="/images/phone.svg"
                                            alt="Moolva App Interface"
                                            width={380}
                                            height={465}
                                            className="w-full h-auto drop-shadow-2xl"
                                            placeholder="blur"
                                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Features List */}
                    <motion.div
                        className="space-y-4 sm:space-y-6 order-1 lg:order-2"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        {features.map((feature, index) => {
                            const IconComponent = feature.icon
                            return (
                                <motion.div
                                    key={index}
                                    className="flex items-start gap-3 sm:gap-4 group"
                                    variants={featureVariants}
                                    whileHover={{ x: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <div className="flex-shrink-0">
                                        <div className={`w-8 h-8 sm:w-10 sm:h-10 ${feature.bgColor} rounded-lg flex items-center justify-center`}>
                                            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-1 sm:mb-2">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                </div>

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
                            LEARN MORE
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}