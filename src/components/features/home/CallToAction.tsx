"use client"

import { motion } from "framer-motion"
import { Button } from "../../ui/button"
import { ArrowRight } from "lucide-react"
// import { useState } from "react"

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

export default function CallToAction() {
    // const [isHovered, setIsHovered] = useState(false)

    return (
        <motion.section
            className="py-20 md:py-32 transition-colors duration-700 ease-in-out bg-gradient-to-br from-[#3F5364] to-[#152532] hover:bg-gradient-to-br hover:from-blue-600 hover:to-blue-500"
            // style={{
            //     background: isHovered
            //         ? 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 50%, #581c87 100%)'
            //         : 'linear-gradient(135deg, #374151 0%, #4b5563 50%, #6b7280 100%)'
            // }}
            // onMouseEnter={() => setIsHovered(true)}
            // onMouseLeave={() => setIsHovered(false)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
        >
            <div className="mx-auto max-w-4xl px-4 text-center">
                {/* Main Heading */}
                <motion.h2
                    className="text-2xl md:text-5xl font-bold text-white mb-6 leading-tight"
                    variants={itemVariants}
                >
                    Ready to Take Your Business
                    <br />
                    to the Next Level?
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    className="text-white text-lg md:text-xl mb-10 max-w-2xl mx-auto"
                    variants={itemVariants}
                >
                    Join thousands of teams who trust Moolva every day.
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Button
                        size="lg"
                        className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 group"
                    >
                        GET STARTED
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    </Button>
                </motion.div>

                {/* Background Decorative Elements */}
                <motion.div
                    className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/8 rounded-full blur-lg"
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.4, 0.8, 0.4]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>
        </motion.section>
    )
}