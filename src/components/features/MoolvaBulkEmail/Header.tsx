'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavItem {
    name: string;
    href: string;
}

interface HeaderProps {
    logo?: {
        text: string;
        subtitle?: string;
    };
    navItems?: NavItem[];
    ctaButton?: {
        text: string;
        href?: string;
        onClick?: () => void;
    };
    className?: string;
}

const Header = ({
    logo = { text: 'Moolva CRM' },
    navItems = [
        { name: 'Features', href: '#features' },
        { name: 'Benefits', href: '#benefits' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Testimonial', href: '#testimonial' },
    ],
    ctaButton = { text: 'Get Started' },
    className = ''
}: HeaderProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3'
                : 'bg-white py-4'
                } ${className}`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex flex-col"
                >
                    <span className="text-2xl font-bold text-gray-900">{logo.text}</span>
                    {logo.subtitle && (
                        <span className="text-sm font-medium text-gray-600 -mt-1">
                            {logo.subtitle}
                        </span>
                    )}
                </motion.div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navItems.map((item) => (
                        <motion.a
                            key={item.name}
                            href={item.href}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
                        >
                            {item.name}
                        </motion.a>
                    ))}
                </nav>

                {/* CTA Button - Desktop */}
                <div className="hidden md:flex">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            className="bg-black hover:bg-gray-800 text-white rounded-full px-6 py-2 text-sm font-medium flex items-center gap-2 transition-all duration-200"
                            onClick={ctaButton.onClick}
                        >
                            {ctaButton.text}
                            <span className='bg-white rounded-full'>
                                <ArrowRight className="w-5 h-5 text-black" />
                            </span>
                        </Button>

                        {/* <Button
                            size="lg"
                            className="bg-gray-800 hover:bg-gray-900 text-white rounded-full p-4 text-base font-medium flex items-center gap-3"
                        >
                            Get Started
                            <span className='bg-white rounded-full'>
                                <ArrowRight className="w-5 h-5 text-black" />
                            </span>
                        </Button> */}
                    </motion.div>
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                        className="text-gray-600 hover:text-gray-900"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </Button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="md:hidden bg-white border-t border-gray-100"
                >
                    <div className="container mx-auto px-6 py-6">
                        <nav className="flex flex-col space-y-4">
                            {navItems.map((item) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    whileTap={{ scale: 0.95 }}
                                    className="text-base font-medium text-gray-600 hover:text-gray-900 py-2 transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </motion.a>
                            ))}
                            <div className="pt-4 border-t border-gray-100">
                                <Button
                                    className="w-full bg-black hover:bg-gray-800 text-white rounded-full py-3 text-sm font-medium flex items-center justify-center gap-2"
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        ctaButton.onClick?.();
                                    }}
                                >
                                    {ctaButton.text}
                                    <ArrowRight size={16} />
                                </Button>
                            </div>
                        </nav>
                    </div>
                </motion.div>
            )}
        </motion.header>
    );
};

export default Header;