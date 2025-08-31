'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    const floatingAnimation = {
        animate: {
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <section className="py-16 md:py-24" style={{ background: 'linear-gradient(to bottom, #FFFFFF, #FFFFFF, #9999994D, #FFFFFF)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
                    <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-6">
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">The CRM Built for Growth</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                        Run campaigns. Close deals. Save time.
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
                        Moolva CRM brings your leads, emails, and automations together in one clean dashboard— helping you work smarter, not harder.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-b from-[#0353F2] to-[#3010E3] hover:bg-[#3010E3] shadow-[#5235EF99] text-white rounded-full px-4 py-2 text-lg font-medium flex items-center gap-3 mx-auto"
                    >
                        Get Started
                        <span className='bg-white rounded-full'>
                            <ArrowRight className="w-5 h-5 text-black" />
                        </span>
                    </motion.button>
                </div>

                {/* Hero Images Section */}
                <div className="relative flex gap-4">
                    {/* Big Hero Image */}
                    <div className="w-[70%] relative">
                        <Image
                            src="/images/crm/big-heros.svg"
                            alt="CRM Dashboard"
                            width={860}
                            height={539}
                            className="w-[860px] h-[539px] object-fit rounded-2xl"
                        />

                        {/* Floating Leads Image */}
                        <motion.div
                            variants={floatingAnimation}
                            animate="animate"
                            className="absolute top-1/4 left-1/4"
                        >
                            <Image
                                src="/images/crm/leads.png"
                                alt="Leads"
                                width={120}
                                height={80}
                                className="rounded-lg"
                            />
                        </motion.div>

                        {/* Floating Call Image */}
                        <motion.div
                            variants={floatingAnimation}
                            animate="animate"
                            style={{ animationDelay: '2s' }}
                            className="absolute bottom-1/4 right-1/4"
                        >
                            <Image
                                src="/images/crm/call.png"
                                alt="Call"
                                width={100}
                                height={60}
                                className="rounded-lg"
                            />
                        </motion.div>
                    </div>

                    {/* Small Hero Image */}
                    <div className="w-[30%]">
                        <Image
                            src="/images/crm/small-hero.svg"
                            alt="CRM Features"
                            width={330}
                            height={539}
                            className="w-[330px] h-[539px] rounded-2xl "
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
