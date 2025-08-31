'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const Testimonials = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const testimonials = [
        {
            quote: "I love how intuitive the dashboard is. Our onboarding time for new staff dropped from weeks to just a few days",
            attribution: "Priya Kumar, Operations Lead, Elevate Digital"
        },
        {
            quote: "The automation features have completely transformed our sales process. We've seen a 40% increase in conversion rates",
            attribution: "Michael Chen, Sales Director, TechFlow Solutions"
        },
        {
            quote: "Moolva CRM has streamlined our customer support workflow. Response times improved dramatically",
            attribution: "Sarah Johnson, Customer Success Manager, GrowthCo"
        },
        {
            quote: "The reporting and analytics capabilities have given us insights we never had before. Game changer!",
            attribution: "David Rodriguez, Marketing Manager, InnovateCorp"
        },
        {
            quote: "Integration with our existing tools was seamless. Moolva CRM fits perfectly into our workflow",
            attribution: "Lisa Thompson, Sales Operations, ScaleUp Inc"
        }
    ];

    const avatars = [
        '/images/crm/avatar1.png',
        '/images/crm/avatar2.png',
        '/images/crm/avatar3.png',
        '/images/crm/avatar4.png',
        '/images/crm/avatar5.png'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % 5); // Cycle through 0-4
        }, 5000); // 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    {/* Left Side - Heading */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                                Why Businesses Love
                                <br />
                                Moolva CRM
                            </h2>
                        </motion.div>
                    </div>

                    {/* Right Side - Testimonial */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            {/* Avatar Stack */}
                            <div className="flex items-center mb-6">
                                <div className="flex -space-x-3">
                                    {avatars.map((avatar, index) => (
                                        <motion.div
                                            key={`${currentTestimonial}-${index}`}
                                            initial={{ rotateY: -90 }}
                                            animate={{ rotateY: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                            className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 ${index === currentTestimonial ? 'border-blue-500 z-10' : 'border-white'
                                                }`}
                                            style={{ transformStyle: 'preserve-3d' }}
                                        >
                                            <Image
                                                src={avatar}
                                                alt={`Avatar ${index + 1}`}
                                                width={48}
                                                height={48}
                                                className="w-full h-full object-cover"
                                            />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Testimonial Quote */}
                            <motion.blockquote
                                key={currentTestimonial}
                                initial={{ rotateX: -90 }}
                                animate={{ rotateX: 0 }}
                                transition={{ duration: 0.6 }}
                                className="text-lg md:text-xl text-gray-900 mb-4 leading-relaxed"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                &quot;{testimonials[currentTestimonial].quote}&quot;
                            </motion.blockquote>

                            {/* Attribution */}
                            <motion.div
                                key={`attribution-${currentTestimonial}`}
                                initial={{ rotateX: -90 }}
                                animate={{ rotateX: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-sm md:text-base text-gray-900 font-medium"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {testimonials[currentTestimonial].attribution}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
