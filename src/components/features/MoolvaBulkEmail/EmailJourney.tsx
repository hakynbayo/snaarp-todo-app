'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface EmailJourneyProps {
    imagePaths?: {
        promotionalCampaigns?: string;
        customerEngagement?: string;
        retentionGrowth?: string;
    };
}

const EmailJourney = ({
    imagePaths = {
        promotionalCampaigns: '/images/bulk/promotions.png',
        customerEngagement: '/images/bulk/customers.png',
        retentionGrowth: '/images/bulk/Content.png'
    }
}: EmailJourneyProps) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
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
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-6 shadow-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">See Moolva at Work</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                        Built for Every Email
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
                        Journey
                    </h3>
                </motion.div>

                {/* Cards Grid - All cards stack vertically */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-6 md:space-y-8"
                >
                    {/* Card 1: Promotional Campaigns - Text left, Image right */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{ y: -5 }}
                        className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        <div className="grid md:grid-cols-2 gap-0 min-h-[300px] md:min-h-[400px]">
                            {/* Content Side */}
                            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center bg-gray-100">
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4">
                                    <div className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                                    <span className="text-sm font-medium text-gray-700">Promotional Campaigns</span>
                                </div>
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                    Boost Sales with Targeted Promotions
                                </h3>
                                <p className="text-gray-600 text-base leading-relaxed">
                                    Send seasonal offers, flash sales, and exclusive deals that reach the right audience at the right time.
                                </p>
                            </div>

                            {/* Image Side */}
                            <div className="relative bg-white flex items-center justify-center p-4">
                                {imagePaths.promotionalCampaigns ? (
                                    <Image
                                        src={imagePaths.promotionalCampaigns}
                                        alt="Promotional Campaigns Dashboard"
                                        width={400}
                                        height={300}
                                        className="object-contain max-w-full max-h-full"
                                    />
                                ) : (
                                    <div className="text-center p-8">
                                        <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-4"></div>
                                        <p className="text-gray-500 text-sm">Promotional Campaigns Dashboard</p>
                                        <p className="text-gray-400 text-xs mt-1">Image will be placed here</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Customer Engagement - Image left, Text right */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{ y: -5 }}
                        className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        <div className="grid md:grid-cols-2 gap-0 min-h-[300px] md:min-h-[400px]">
                            {/* Image Side */}
                            <div className="relative bg-white flex items-center justify-center p-4 order-2 md:order-1">
                                {imagePaths.customerEngagement ? (
                                    <Image
                                        src={imagePaths.customerEngagement}
                                        alt="Customer Engagement Dashboard"
                                        width={400}
                                        height={300}
                                        className="object-contain max-w-full max-h-full"
                                    />
                                ) : (
                                    <div className="text-center p-8">
                                        <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-4"></div>
                                        <p className="text-gray-500 text-sm">Customer Engagement Dashboard</p>
                                        <p className="text-gray-400 text-xs mt-1">Image will be placed here</p>
                                    </div>
                                )}
                            </div>

                            {/* Content Side */}
                            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center bg-gray-100 order-1 md:order-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4">
                                    <div className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                                    <span className="text-sm font-medium text-gray-700">Customer Engagement</span>
                                </div>
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                    Build Stronger Relationships
                                </h3>
                                <p className="text-gray-600 text-base leading-relaxed">
                                    Stay connected with your subscribers using consistent, meaningful communication.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3: Retention & Growth - Text left, Image right */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{ y: -5 }}
                        className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        <div className="grid md:grid-cols-2 gap-0 min-h-[300px] md:min-h-[400px]">
                            {/* Content Side */}
                            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center bg-gray-100">
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4">
                                    <div className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                                    <span className="text-sm font-medium text-gray-700">Retention & Growth</span>
                                </div>
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                    Keep Customers Coming Back
                                </h3>
                                <p className="text-gray-600 text-base leading-relaxed">
                                    Re-engage inactive subscribers and turn one-time buyers into loyal fans.
                                </p>
                            </div>

                            {/* Image Side */}
                            <div className="relative bg-white flex items-center justify-center p-4">
                                {imagePaths.retentionGrowth ? (
                                    <Image
                                        src={imagePaths.retentionGrowth}
                                        alt="Retention & Growth Dashboard"
                                        width={400}
                                        height={300}
                                        className="object-contain max-w-full max-h-full"
                                    />
                                ) : (
                                    <div className="text-center p-8">
                                        <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-4"></div>
                                        <p className="text-gray-500 text-sm">Retention & Growth Dashboard</p>
                                        <p className="text-gray-400 text-xs mt-1">Image will be placed here</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default EmailJourney;