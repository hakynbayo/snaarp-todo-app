'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Integration = () => {
    // Integration icons with their positions in the circle
    const integrations = [
        {
            id: 1,
            name: 'Gmail',
            iconPath: '/images/bulk/gmail.svg',
            position: { top: '10%', left: '50%', transform: 'translateX(-50%)' }
        },
        {
            id: 2,
            name: 'Like Gmail',
            iconPath: '/images/bulk/like-gmail.svg',
            position: { top: '25%', right: '20%' }
        },
        {
            id: 3,
            name: 'Vimeo',
            iconPath: '/images/bulk/vimeo.svg',
            position: { top: '25%', left: '20%' }
        },
        {
            id: 4,
            name: 'Meta',
            iconPath: '/images/bulk/meta.svg',
            position: { bottom: '25%', left: '20%' }
        },
        {
            id: 5,
            name: 'Dropbox',
            iconPath: '/images/bulk/dropbox.svg',
            position: { bottom: '25%', right: '20%' }
        },
        {
            id: 6,
            name: 'Shopify',
            iconPath: '/images/bulk/shopify.svg', // You can add more images here
            position: { bottom: '10%', left: '50%', transform: 'translateX(-50%)' }
        }
    ];

    // Animation variants for the rotating circle
    const rotateVariants = {
        animate: {
            rotate: 360,
            transition: {
                duration: 20,
                repeat: Infinity,
                ease: "linear"
            }
        }
    };

    // Animation variants for individual icons (counter-rotate to keep them upright)
    const iconVariants = {
        animate: {
            rotate: -360,
            transition: {
                duration: 20,
                repeat: Infinity,
                ease: "linear"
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
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">Integration</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Seamless Connections,
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                        Limitless Possibilities
                    </h3>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Moolva integrates with the tools you already use — making it easy to sync data, automate workflows, and supercharge your campaigns.
                    </p>
                </motion.div>

                {/* Integration Circle */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative max-w-2xl mx-auto"
                >
                    {/* Background Circle */}
                    <div className="relative w-96 h-96 md:w-[500px] md:h-[500px] mx-auto">
                        {/* Gray Circle Background */}
                        <div className="absolute inset-0 bg-gray-200 rounded-full opacity-30"></div>

                        {/* Rotating Container */}
                        <motion.div
                            variants={rotateVariants}
                            animate="animate"
                            className="absolute inset-0"
                        >
                            {/* Integration Icons */}
                            {integrations.map((integration) => (
                                <motion.div
                                    key={integration.id}
                                    variants={iconVariants}
                                    animate="animate"
                                    className="absolute"
                                    style={integration.position}
                                >
                                    <div className={`w-full h-full rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                                        <Image
                                            src={integration.iconPath}
                                            alt={integration.name}
                                            width={58}
                                            height={58}
                                            className="w-10 h-10 md:w-16 md:h-16"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Center Logo */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-white rounded-2xl flex items-center justify-center shadow-xl"
                        >
                            <div className={`w-full h-full rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                                <Image
                                    src="/images/Moolvalogo.png"
                                    alt="Moolva"
                                    width={58}
                                    height={58}
                                    className="w-8 h-8 md:w-10 md:h-10"
                                />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Integration Logos Row (Optional - for actual brand logos) */}

            </div>
        </section>
    );
};

export default Integration;