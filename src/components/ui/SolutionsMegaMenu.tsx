"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@radix-ui/react-dropdown-menu"
import { Button } from "./button"

const solutions = [
    {
        title: "Automated Invoicing & Payments",
        description: "Create invoices in seconds, send them to clients, and get paid faster with automated payment reminders through Moolva Books.",
        href: "/solutions/invoicing",
        imagePath: "/images/MacbookPro.svg", // Replace with your image path
        gradient: "from-purple-100 to-pink-100"
    },
    {
        title: "AI-Powered Customer Support",
        description: "Use Moolva AI Chat to answer common questions instantly, route support tickets, and keep customers satisfied 24/7.",
        href: "/solutions/customer-support",
        imagePath: "/images/ai.svg", // Replace with your image path
        gradient: "from-blue-100 to-cyan-100"
    },
    {
        title: "End-to-End Sales Management",
        description: "Track leads, manage pipelines, schedule follow-ups, and close deals without leaving Moolva CRM.",
        href: "/solutions/sales-management",
        imagePath: "/images/email.svg", // Replace with your image path
        gradient: "from-purple-100 to-blue-100"
    }
]

function SolutionCard({
    title,
    description,
    href,
    imagePath,
    gradient
}: {
    title: string
    description: string
    href: string
    imagePath: string
    gradient: string
}) {
    return (
        <DropdownMenuItem asChild className="p-4 focus:bg-transparent">
            <Link
                href={href}
                className="block w-full group "
            >
                {/* Image Container */}
                <div className={`relative rounded-2xl p-6 mb-4 bg-gradient-to-br ${gradient} overflow-hidden transition-transform duration-300 hover:border-none`}>
                    <div className="aspect-[4/3] relative bg-white rounded-lg shadow-sm overflow-hidden">
                        <Image
                            src={imagePath}
                            alt={title}
                            fill
                            className="object-cover"
                            placeholder="blur"
                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        />
                    </div>
                </div>

                {/* Content */}
                <div>
                    <h3 className="font-semibold text-gray-900 text-base mb-2 group-hover:text-blue-600 transition-colors">
                        {title}
                    </h3>
                    <p className="text-xs text-gray leading-relaxed">
                        {description}
                    </p>
                </div>
            </Link>
        </DropdownMenuItem>
    )
}

export default function SolutionsMegaMenu() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="group inline-flex items-center gap-1 px-3 py-2 text-xl font-semibold text-gray hover:text-gray-900">
                    Solutions
                    <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="center"
                className="w-[1200px] p-8 bg-white border border-gray-200 shadow-2xl rounded-2xl mt-8"
                sideOffset={8}
            >
                <div className="grid grid-cols-3 gap-8">
                    {solutions.map((solution) => (
                        <SolutionCard key={solution.title} {...solution} />
                    ))}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

// Export solutions array for use in mobile menu
export { solutions }