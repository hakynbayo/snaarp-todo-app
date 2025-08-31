"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, PanInfo } from "framer-motion"
import { Button } from "../../ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const features = [
    {
        id: 1,
        title: "Instant Client Invoicing",
        description: "With Moolva Books, send professional invoices in seconds, track payments in real time, and keep your cash flow healthy.",
        imagePath: "/images/invoicing.svg",
        bgColor: "bg-white"
    },
    {
        id: 2,
        title: "Smart Scheduling",
        description: "Use Moolva Calendar to book meetings, manage deadlines, and sync team availability — all without the endless email chains.",
        imagePath: "/images/scheduling.svg",
        bgColor: "bg-white"
    },
    {
        id: 3,
        title: "AI-Powered Assistance",
        description: "Let Moolva AI Chat handle FAQs, route support requests, and give you quick answers so you can focus on high-value work.",
        imagePath: "/images/ai-img.svg",
        bgColor: "bg-white"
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

const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
}

export default function ProductivityEdge() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const constraintsRef = useRef(null)

    const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const swipeThreshold = 50
        if (Math.abs(info.offset.x) > swipeThreshold) {
            if (info.offset.x > 0 && currentIndex > 0) {
                setCurrentIndex(currentIndex - 1)
            } else if (info.offset.x < 0 && currentIndex < features.length - 1) {
                setCurrentIndex(currentIndex + 1)
            }
        }
    }

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % features.length)
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + features.length) % features.length)
    }

    return (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#F9FAFB]">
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
                        className="inline-block mb-4"
                        variants={itemVariants}
                    >
                        <span className="inline-block bg-gradient-to-r from-white to-[#EBF5FF] shadow-md px-4 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-medium text-blue">
                            Moolva Productivity Edge
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-primary max-w-3xl leading-tight mb-3 sm:mb-4 mx-auto px-4"
                        variants={itemVariants}
                    >
                        Boost Your Workflow with Tools Designed for Speed and Simplicity
                    </motion.h2>
                </motion.div>

                {/* Desktop Grid */}
                <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature) => (
                        <motion.div
                            key={feature.id}
                            className="group"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={cardVariants}
                            whileHover={{ y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className={`relative shadow-lg rounded-2xl px-2 ${feature.bgColor} overflow-hidden h-full`}>
                                <div className="relative h-48 sm:h-56 flex items-center justify-center p-4">
                                    <Image
                                        src={feature.imagePath}
                                        alt={feature.title}
                                        width={329}
                                        height={322}
                                        className="max-w-full max-h-full object-contain"
                                        placeholder="blur"
                                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                    />
                                </div>
                                <div className="text-left p-4 sm:p-6">
                                    <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2 sm:mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-ash text-sm sm:text-base text-left leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile Carousel */}
                <div className="md:hidden">
                    <div className="relative overflow-hidden rounded-2xl">
                        <motion.div
                            ref={constraintsRef}
                            className="flex"
                            drag="x"
                            dragConstraints={constraintsRef}
                            onDragEnd={handleDragEnd}
                            animate={{ x: -currentIndex * 100 + "%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            {features.map((feature) => (
                                <motion.div
                                    key={feature.id}
                                    className="w-full flex-shrink-0 px-2"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-50px" }}
                                    variants={cardVariants}
                                >
                                    <div className={`relative shadow-lg rounded-2xl px-2 ${feature.bgColor} overflow-hidden`}>
                                        <div className="relative h-48 flex items-center justify-center p-4">
                                            <Image
                                                src={feature.imagePath}
                                                alt={feature.title}
                                                width={329}
                                                height={322}
                                                className="max-w-full max-h-full object-contain"
                                                placeholder="blur"
                                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                            />
                                        </div>
                                        <div className="text-left p-4">
                                            <h3 className="text-lg font-semibold text-primary mb-2">
                                                {feature.title}
                                            </h3>
                                            <p className="text-ash text-sm text-left leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Mobile Navigation Dots */}
                        <div className="flex justify-center gap-2 mt-6">
                            {features.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? 'bg-blue' : 'bg-ash/30'
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>

                        {/* Mobile Navigation Arrows */}
                        {currentIndex > 0 && (
                            <button
                                onClick={prevSlide}
                                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                                aria-label="Previous slide"
                            >
                                <ChevronLeft className="w-4 h-4 text-gray" />
                            </button>
                        )}
                        {currentIndex < features.length - 1 && (
                            <button
                                onClick={nextSlide}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                                aria-label="Next slide"
                            >
                                <ChevronRight className="w-4 h-4 text-gray" />
                            </button>
                        )}
                    </div>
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