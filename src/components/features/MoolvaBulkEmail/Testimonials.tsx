'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'Alexander Grant',
            title: 'Marketing Director',
            company: 'NovelReach Media',
            avatar: '/images/avatars/Image.svg',
            testimonial: 'Moolva transformed how we run bulk campaigns. The analytics dashboard gives us instant clarity, and we\'ve increased our open rates by over 30% in just two months.'
        },
        {
            id: 2,
            name: 'Chloe Martinez',
            title: 'Founder',
            company: 'Bloom & Co.',
            avatar: '/images/avatars/Image(1).svg',
            testimonial: 'Before Moolva, email marketing felt complicated. Now, I can design beautiful emails in minutes, automate flows, and actually see what\'s working in real time.'
        },
        {
            id: 3,
            name: 'Ethan Wallace',
            title: 'Head of Growth',
            company: 'Apex Dynamics',
            avatar: '/images/avatars/Container(3).svg',
            testimonial: 'Moolva has completely streamlined our process. From scheduling to reporting, everything works smoothly. Our team saves hours each week compared to our old platform.'
        },
        {
            id: 4,
            name: 'Sophia Bennett',
            title: 'E-commerce Manager',
            company: 'LuxeLiving Home',
            avatar: '/images/avatars/Container(4).svg',
            testimonial: 'The automation tools are a lifesaver. With Moolva, we run welcome sequences, loyalty updates, and promotional blasts without lifting a finger.'
        },
        {
            id: 5,
            name: 'Nathan Kim',
            title: 'Operations Lead',
            company: 'ZenithTech',
            avatar: '/images/avatars/CFhVG6rMxp4SAwBRAfiPVXIwms0.jpg.svg',
            testimonial: 'Moolva gives us both speed and control. We can customize templates, segment our audiences, and monitor results instantly. It\'s easily the most efficient tool we\'ve used.'
        },
        {
            id: 6,
            name: 'Isabella Ford',
            title: 'Creative Director',
            company: 'Stellar Brands',
            avatar: '/images/avatars/yz0TE9272FubdXOjN0cG1V8Jpw.jpg.svg',
            testimonial: 'Our campaigns look polished and professional thanks to Moolva\'s editor. More importantly, the performance insights have helped us double our click-through rate.'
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
                        <span className="text-sm font-medium text-gray-700">Testimonials</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Trusted by Teams
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                        Worldwide
                    </h3>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        See how businesses of all sizes use Moolva to send smarter emails, grow their audience, and achieve better results.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {testimonials.map((testimonial) => (
                        <motion.div
                            key={testimonial.id}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="bg-gray-50 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                        >
                            {/* Avatar and Info */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                                    <Image
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="font-semibold text-gray-900 text-sm md:text-base">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-gray-600 text-xs md:text-sm">
                                        {testimonial.title} | {testimonial.company}
                                    </p>
                                </div>
                            </div>

                            {/* Testimonial Text */}
                            <blockquote className="text-gray-700 leading-relaxed text-sm md:text-base">
                                &quot;{testimonial.testimonial}&quot;
                            </blockquote>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;