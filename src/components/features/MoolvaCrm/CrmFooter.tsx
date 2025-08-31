"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Twitter, Linkedin, Youtube, Instagram, Facebook } from "lucide-react"

const footerSections = [
    {
        title: "About Moolva",
        links: [
            { label: "About Us", href: "/about" },
            { label: "Careers", href: "/careers" },
            { label: "Press & Media", href: "/press" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy", href: "/privacy" }
        ]
    },
    {
        title: "Products",
        links: [
            { label: "Moolva Books", href: "/books" },
            { label: "Moolva AI Chat", href: "/ai-chat" },
            { label: "Moolva Email", href: "/email" },
            { label: "Moolva ID Card Manager", href: "/id-manager" },
            { label: "Moolva HR", href: "/hr" },
            { label: "Moolva Calendar", href: "/calendar" },
            { label: "Moolva CRM", href: "/crm" }
        ]
    },
    {
        title: "Resources",
        links: [
            { label: "Blog", href: "/blog" },
            { label: "Help Center", href: "/help" },
            { label: "Guides & Tutorials", href: "/guides" },
            { label: "API Documentation", href: "/api-docs" },
            { label: "System Status", href: "/status" }
        ]
    },
    {
        title: "Legal",
        links: [
            { label: "Terms of Service", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Cookie Policy", href: "/cookies" },
            { label: "Security Practices", href: "/security" }
        ]
    }
]

const socialLinks = [
    { icon: Twitter, href: "https://twitter.com/moolva", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/moolva", label: "LinkedIn" },
    { icon: Youtube, href: "https://youtube.com/@moolva", label: "YouTube" },
    { icon: Instagram, href: "https://instagram.com/moolva", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com/moolva", label: "Facebook" }
]

export default function Footer() {
    return (
        <footer className="bg-white border-t -mt-26 border-gray-200">
            <div className="mx-auto max-w-7xl px-4 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="text-2xl font-bold text-gray-900 mb-6 block">
                            Moolva
                        </Link>

                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <span>hello@moolva.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-gray-400" />
                                <span>(123) 456-7890</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                <span>45 Buchanan St, Phoenix, AZ 85003</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 mt-6">
                            {socialLinks.map((social) => {
                                const IconComponent = social.icon
                                return (
                                    <Link
                                        key={social.label}
                                        href={social.href}
                                        className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                                        aria-label={social.label}
                                    >
                                        <IconComponent className="w-4 h-4 text-gray-600" />
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerSections.map((section) => (
                        <div key={section.title} className="lg:col-span-1">
                            <h3 className="font-semibold text-gray-900 mb-4">
                                {section.title}
                            </h3>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-sm text-gray">
                            Copyright © 2024 Moolva Inc. All rights reserved.
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <Link href="/privacy-policy" className="text-gray hover:text-gray-900 transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-gray hover:text-gray-900 transition-colors">
                                Terms and Conditions
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}