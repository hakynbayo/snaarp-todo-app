'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const ForEveryTeam = () => {

    const targetAudiences = [
        {
            title: 'Teams',
            items: [
                'Sales teams',
                'Marketing departments',
                'Customer support teams'
            ]
        },
        {
            title: 'Businesses',
            items: [
                'Small businesses & startups',
                'Enterprises & organizations',
                'Agencies & consultants'
            ]
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    {/* Left Side - Mobile Phone Image */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <Image
                                src="/images/crm/mobile.svg" // You can replace with actual image path
                                alt="Mobile CRM Interface"
                                width={400}
                                height={500}
                                className="w-full h-auto rounded-2xl shadow-lg"
                            />
                        </motion.div>
                    </div>

                    {/* Right Side - Text Content */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                                The CRM solution built for every team
                            </h2>
                            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                                Whether you&apos;re closing deals, launching campaigns, or managing customer relationships, Moolva CRM adapts to your workflow—no matter the size of your business.
                            </p>

                            {/* Target Audiences */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {targetAudiences.map((audience, index) => (
                                    <div key={index}>
                                        <h3 className="font-semibold text-gray-900 mb-4">{audience.title}</h3>
                                        <ul className="space-y-3">
                                            {audience.items.map((item, itemIndex) => (
                                                <li key={itemIndex} className="flex items-center gap-3">
                                                    <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                                    <span className="text-gray-600">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForEveryTeam;
