"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
}

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
}

const tools = [
    {
        id: 1,
        imagePath: "/images/invoicing.svg",
        title: "Moolva Books",
        description: "Leading Navigation App With Over 100K POIs",
        gradient: "from-blue-50 to-blue-100"
    },
    {
        id: 2,
        imagePath: "/images/ai.svg",
        title: "Moolva AI-Chat",
        description: "Customized SaaS App For 10+ Truck Fleets",
        gradient: "from-green-50 to-green-100"
    },
    {
        id: 3,
        imagePath: "/images/email.svg",
        title: "Moolva Email",
        description: "Secure, professional email designed for productivity and privacy",
        gradient: "from-purple-50 to-purple-100"
    },
    {
        id: 4,
        imagePath: "/images/hr.svg",
        title: "Moolva HR",
        description: "From recruitment to payroll, manage your team in one place..",
        gradient: "from-orange-50 to-orange-100"
    },

]

export default function ToolsYouNeed() {
    return (
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
            <div className="mx-auto max-w-7xl px-4">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={itemVariants}
                >
                    <h2
                        className="text-xl md:text-4xl text-primary mb-4"
                    >
                        The Tools You Need to Run Your Business
                    </h2>
                </motion.div>

                {/* Tools Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                >
                    {tools.map((tool) => (
                        <motion.div
                            key={tool.id}
                            className="group cursor-pointer"
                            variants={itemVariants}
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            {/* Image Container */}
                            <div className={`relative rounded-2xl p-6 mb-6 bg-gradient-to-br ${tool.gradient} backdrop-blur-sm border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300`}>
                                <div className="aspect-[4/3] relative bg-white rounded-lg shadow-sm overflow-hidden">
                                    <Image
                                        src={tool.imagePath}
                                        alt={tool.title}
                                        fill
                                        className="object-cover"
                                        placeholder="blur"
                                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="text-center">
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    {tool.title}
                                </h3>
                                <p className="text-gray-600 text-base leading-relaxed">
                                    {tool.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    className="text-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={itemVariants}
                >
                    <button className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 group">
                        <span>EXPLORE ALL MOOLVA PRODUCTS</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
