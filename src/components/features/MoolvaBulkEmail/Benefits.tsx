'use client';

import { motion } from 'framer-motion';
import { BarChart3, Monitor, Settings, ChartPie, Mail, Users } from 'lucide-react';

const Benefits = () => {
    const benefits = [
        {
            id: 1,
            icon: BarChart3,
            title: 'Smart Audience Insights',
            description: 'Track who opens, clicks, and converts so you can refine campaigns and boost results.'
        },
        {
            id: 2,
            icon: Monitor,
            title: 'Campaign Management',
            description: 'Manage multiple campaigns from one dashboard without losing track of performance.'
        },
        {
            id: 3,
            icon: Settings,
            title: 'Drag-and-Drop Design',
            description: 'Customize layouts, add images, and create stunning templates in minutes in the same environment.'
        },
        {
            id: 4,
            icon: ChartPie,
            title: 'Real-Time Email Analytics',
            description: 'See live results for every email sent - opens, clicks, bounces, and unsubscribes at a glance.'
        },
        {
            id: 5,
            icon: Mail,
            title: 'Smarter Deliverability',
            description: 'With optimized sending and list health tools, your emails reach the people who matter.'
        },
        {
            id: 6,
            icon: Users,
            title: 'Team Collaboration',
            description: 'Assign roles, set permissions, and collaborate on campaigns without stepping on toes.'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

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
    };

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-6">
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">Benefits</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Achieve more with effortless
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                        work efficiency
                    </h3>
                </motion.div>

                {/* Benefits Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
                >
                    {benefits.map((benefit) => (
                        <motion.div
                            key={benefit.id}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="text-center shadow-md group hover:bg-gray-50 p-6 rounded-2xl transition-all duration-300"
                        >
                            {/* Icon */}
                            <div className="flex justify-center mb-6">
                                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-300">
                                    <benefit.icon className="w-8 h-8 text-gray-700" />
                                </div>
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Benefits;