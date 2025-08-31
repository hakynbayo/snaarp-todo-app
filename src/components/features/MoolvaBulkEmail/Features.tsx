'use client';

import { motion } from 'framer-motion';
import { BarChart3, Sparkles, Users, Zap, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const Features = () => {
    const features = [
        {
            id: 1,
            icon: BarChart3,
            title: 'Campaign Performance',
            description: 'Track opens, clicks, bounces, and unsubscribes instantly with easy-to-read charts.',
            imagePath: '/images/bulk/campaign-performance.svg', // You can replace with actual image path
        },
        {
            id: 2,
            icon: Sparkles,
            title: 'Drag-and-Drop Builder',
            description: 'Design stunning campaigns with images, buttons, and dynamic fields no coding needed.',
            imagePath: '/images/bulk/info.svg', // You can replace with actual image path
        },
        {
            id: 3,
            icon: Users,
            title: 'Smart Segmentation',
            description: 'Organize your audience with tags, filters, and custom fields to deliver hyper-targeted messages.',
            imagePath: '/images/bulk/smart.svg', // You can replace with actual image path
        },
        {
            id: 4,
            icon: Zap,
            title: 'Automated Journeys',
            description: 'Set up welcome sequences, cart reminders, and re-engagement flows that run themselves.',
            imagePath: '/images/bulk/automated.svg', // You can replace with actual image path
        },
        {
            id: 5,
            icon: TrendingUp,
            title: 'Advanced Analytics',
            description: 'Visualize engagement trends, subscriber growth, and top-performing campaigns in one dashboard.',
            imagePath: '/images/bulk/subscriber.svg', // You can replace with actual image path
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
                        <span className="text-sm font-medium text-gray-700">Features</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Enhance workflow with
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                        powerful tools
                    </h3>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {/* Campaign Performance */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-[#F2F2F2] rounded-2xl max-h-118 p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                                <BarChart3 className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{features[0].title}</h3>
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {features[0].description}
                        </p>
                        {/* Feature Image */}
                        <div className="mt-4">
                            <Image
                                src={features[0].imagePath}
                                alt={features[0].title}
                                width={334}
                                height={280}
                                className="w-full h-72 rounded-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Drag-and-Drop Builder - Spans 2 columns */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="md:col-span-2 bg-[#F2F2F2] rounded-2xl max-h-118 p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{features[1].title}</h3>
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed max-w-md">
                            {features[1].description}
                        </p>
                        {/* Feature Image */}
                        <div className="mt-4">
                            <Image
                                src={features[1].imagePath}
                                alt={features[1].title}
                                width={847}
                                height={280}
                                className="w-full h-72 rounded-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Smart Segmentation */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-[#F2F2F2] rounded-2xl max-h-118 p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{features[2].title}</h3>
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {features[2].description}
                        </p>
                        {/* Feature Image */}
                        <div className="mt-4">
                            <Image
                                src={features[2].imagePath}
                                alt={features[2].title}
                                width={334}
                                height={280}
                                className="w-full h-72 rounded-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Automated Journeys */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-[#F2F2F2] rounded-2xl max-h-118 p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{features[3].title}</h3>
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {features[3].description}
                        </p>
                        {/* Feature Image */}
                        <div className="mt-4">
                            <Image
                                src={features[3].imagePath}
                                alt={features[3].title}
                                width={334}
                                height={280}
                                className="w-full h-72 rounded-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Advanced Analytics */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-[#F2F2F2] rounded-2xl max-h-118 p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{features[4].title}</h3>
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {features[4].description}
                        </p>
                        {/* Feature Image */}
                        <div className="mt-4">
                            <Image
                                src={features[4].imagePath}
                                alt={features[4].title}
                                width={334}
                                height={280}
                                className="w-full h-72 rounded-lg"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Features;