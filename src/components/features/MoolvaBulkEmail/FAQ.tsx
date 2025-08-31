'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion';


const FAQ = () => {
    const faqs = [
        {
            id: 'item-1',
            question: 'What is Moolva Bulk Email?',
            answer: 'Moolva is an all-in-one platform for creating, sending, and tracking bulk email campaigns. It combines a drag-and-drop builder, advanced automation, and real-time analytics so you can connect with your audience at scale.',
            defaultOpen: true
        },
        {
            id: 'item-2',
            question: 'How many emails can I send with Moolva?',
            answer: 'Our plans range from 10,000 emails per month on the starter plan to unlimited emails on enterprise plans. You can always upgrade as your business grows.'
        },
        {
            id: 'item-3',
            question: 'Does Moolva ensure my emails don\'t go to spam?',
            answer: 'Yes! We use advanced deliverability tools including SPF, DKIM, and DMARC authentication, plus we monitor sender reputation and provide list hygiene tools to maximize inbox placement.'
        },
        {
            id: 'item-4',
            question: 'Can I automate my campaigns?',
            answer: 'Absolutely! Create welcome sequences, abandoned cart reminders, re-engagement campaigns, and more with our visual automation builder. Set triggers and let your campaigns run themselves.'
        },
        {
            id: 'item-5',
            question: 'Does Moolva support integrations with other tools?',
            answer: 'Yes, we integrate with popular CRMs, e-commerce platforms, and marketing tools including Shopify, WooCommerce, Salesforce, HubSpot, and many more through our API and native integrations.'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left Column - Header and CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:sticky lg:top-8"
                    >
                        {/* Section Badge */}
                        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-6 shadow-sm">
                            <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                            <span className="text-sm font-medium text-gray-700">FAQ&apos;s</span>
                        </div>

                        {/* Main Heading */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                            Answers to common questions about us
                        </h2>

                        {/* CTA Button */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Button
                                size="lg"
                                className="bg-gray-800 hover:bg-gray-900 text-white rounded-full p-4 text-base font-medium flex items-center gap-3"
                            >
                                Get Started
                                <span className='bg-white rounded-full'>
                                    <ArrowRight className="w-5 h-5 text-black" />
                                </span>
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - FAQ Accordion */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
                    >
                        <Accordion
                            type="single"
                            collapsible
                            defaultValue="item-1"
                            className="space-y-4"
                        >
                            {faqs.map((faq) => (
                                <motion.div
                                    key={faq.id}
                                    variants={itemVariants}
                                >
                                    <AccordionItem
                                        value={faq.id}
                                        className="border border-gray-200 rounded-xl px-6 py-2 hover:border-gray-300 transition-colors"
                                    >
                                        <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-4 text-base md:text-lg">
                                            {faq.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-gray-600 leading-relaxed pb-4 text-sm md:text-base">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                </motion.div>
                            ))}
                        </Accordion>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;