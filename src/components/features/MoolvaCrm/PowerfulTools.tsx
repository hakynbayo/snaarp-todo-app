'use client';

import { motion } from 'framer-motion';
import { Rocket, Users, Target } from 'lucide-react';
import Image from 'next/image';

const PowerfulTools = () => {
    const topFeatures = [
        {
            id: 1,
            title: 'Centralized Data Hub',
            description: 'Access and update all your leads, deals, and campaign metrics in one secure, cloud-based workspace—anytime, anywhere.',
            imagePath: '/images/crm/centralized.svg', // You can replace with actual image path
        },
        {
            id: 2,
            title: 'Lightning-Fast Automation',
            description: 'Trigger follow-ups, assign tasks, and update records instantly with automation that works at the speed of your business.',
            imagePath: '/images/crm/lightening.svg', // You can replace with actual image path
        }
    ];

    const bottomFeatures = [
        {
            id: 1,
            icon: Rocket,
            title: 'Visual Pipeline Tracking',
            description: 'Easily drag, drop, and update deals through every stage for a crystal-clear view of your sales progress.'
        },
        {
            id: 2,
            icon: Users,
            title: 'Advanced Contact Segmentation',
            description: 'Filter and group contacts by location, engagement level, tags, or behavior to send hyper-targeted campaigns that convert'
        },
        {
            id: 3,
            icon: Target,
            title: 'Scheduled Campaigns',
            description: 'Plan ahead by scheduling emails and follow-ups to go out at the perfect time—automatically.'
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
        <section className="py-16 md:py-24 ">
            <div className="bg-[#101011] rounded-2xl max-w-7xl mx-auto p-6 sm:p-16 lg:p-24">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Powerful Tools for Smarter
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                        Customer Relationships
                    </h3>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    {/* Top Row - Large Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 py-1 gap-8">
                        {topFeatures.map((feature) => (
                            <motion.div
                                key={feature.id}
                                variants={itemVariants}
                                className="bg-[#2B2B2C] rounded-2xl px-1 shadow-lg"
                            >


                                <div className="mt-4">
                                    <Image
                                        src={feature.imagePath}
                                        alt={feature.title}
                                        width={400}
                                        height={250}
                                        className="w-full h-auto rounded-lg"
                                    />
                                </div>
                                <div className='p-6'>

                                    <h3 className="text-xl font-bold text-white mb-4">
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#A7A7A7] text-sm mb-6 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Bottom Row - Small Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {bottomFeatures.map((feature) => (
                            <motion.div
                                key={feature.id}
                                variants={itemVariants}
                                className="rounded-2xl p-6 md:p-8 justify-start shadow-lg text-left"
                            >
                                <div className="w-16 h-16 bg-[#2B2B2C] rounded-xl flex items-center justify-center mx-auto mb-6">
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-[#A7A7A7] text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PowerfulTools;