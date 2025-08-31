'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    const plans = [
        {
            id: 1,
            name: 'Standard',
            monthlyPrice: 19,
            yearlyPrice: 15,
            description: '/user/month billed monthly',
            features: [
                '1,000 contacts',
                'Mass email',
                'Custom modules',
                'Workflows',
                'Sales forecasting',
                'Lookup fields',
                'Office 365 integration'
            ],
            buttonStyle: 'bg-gray-800 hover:bg-gray-700',
            popular: false
        },
        {
            id: 2,
            name: 'Professional',
            monthlyPrice: 49,
            yearlyPrice: 39,
            description: '/user/month billed monthly',
            features: [
                '10,000 contacts',
                'Advanced segmentation & tagging',
                'Unlimited email campaigns',
                'Advanced automations',
                'A/B testing for campaigns',
                'All integrations',
                'Priority support'
            ],
            buttonStyle: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800',
            popular: true
        },
        {
            id: 3,
            name: 'Enterprise',
            monthlyPrice: 79,
            yearlyPrice: 63,
            description: '/user/month billed monthly',
            features: [
                'Unlimited contacts',
                'Dedicated account manager',
                'Custom onboarding & training',
                'White-label CRM',
                'Advanced compliance features',
                'API access & custom integrations',
                'Moolva - AI assistant'
            ],
            buttonStyle: 'bg-gray-800 hover:bg-gray-700',
            popular: false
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
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <h2 className="max-w-3xl mx-auto text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                        Simple, transparent pricing built for growth
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
                        Choose a plan that matches your needs. No contracts, no hidden fees—just powerful CRM tools to help you manage contacts, run campaigns, and automate your workflow.
                    </p>

                    {/* Pricing Toggle */}
                    <div className="flex items-center justify-center gap-4">
                        <span className={`text-sm font-medium ${!isYearly ? 'text-blue-600' : 'text-gray-600'}`}>
                            Monthly
                        </span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isYearly ? 'bg-blue-600' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isYearly ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                            />
                        </button>
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-medium ${isYearly ? 'text-blue-600' : 'text-gray-600'}`}>
                                Yearly
                            </span>
                            <span className="text-xs text-blue-600 font-medium">20% off</span>
                        </div>
                    </div>
                </motion.div>

                {/* Pricing Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {plans.map((plan) => (
                        <motion.div
                            key={plan.id}
                            variants={itemVariants}
                            className={`relative bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200 ${plan.popular ? 'ring-2 ring-blue-500' : ''
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                                <div className="mb-6">
                                    <span className="text-4xl md:text-5xl font-bold text-gray-900">
                                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                                    </span>
                                </div>
                                <button className={`w-full ${plan.buttonStyle} text-white font-semibold py-3 px-6 rounded-lg transition-colors`}>
                                    START FREE TRIAL
                                </button>
                            </div>

                            <div>
                                <h4 className="font-semibold text-gray-900 mb-4">
                                    {plan.id === 1 ? 'All the essentials:' :
                                        plan.id === 2 ? 'Everything in Standard +' :
                                            'Everything in Professional +'}
                                </h4>
                                <ul className="space-y-3">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-600">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Pricing;
