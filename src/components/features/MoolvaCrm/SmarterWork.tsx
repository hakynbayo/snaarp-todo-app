'use client';

import { motion } from 'framer-motion';
import { BarChart3, Users, Puzzle } from 'lucide-react';
import Image from 'next/image';

const GrowthEngine = () => {
    const features = [
        {
            id: 1,
            icon: BarChart3,
            title: 'Real-Time Insights',
            description: 'Monitor campaign performance and lead activity as it happens, so you can make smarter decisions instantly.'
        },
        {
            id: 2,
            icon: Users,
            title: 'Seamless Collaboration',
            description: 'Share updates with your team, assign tasks, and keep everyone aligned in one central workspace.'
        },
        {
            id: 3,
            icon: Puzzle,
            title: 'Effortless Integration',
            description: 'Connect Moolva CRM with your favorite tools for a truly unified workflow.'
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    {/* Left Column - Features */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                                Smarter work. Bigger wins.
                            </h2>

                            <div className="space-y-8">
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={feature.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.2 }}
                                        className="flex gap-4"
                                    >
                                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <feature.icon className="w-6 h-6 text-gray-700" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                                {feature.title}
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Pipeline Image */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Image
                                src="/images/crm/pipeline.svg"
                                alt="CRM Pipeline Interface"
                                width={600}
                                height={400}
                                className="w-full h-auto rounded-2xl shadow-lg"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GrowthEngine;