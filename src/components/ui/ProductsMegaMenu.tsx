"use client"

import Link from "next/link"
import {
    Calendar,
    ChevronDown,
    DollarSign,
    IdCard,
    Mail,
    MessageSquare,
    UserCog,
    PanelsTopLeft,
} from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@radix-ui/react-dropdown-menu"
import { Button } from "./button"

const products = [
    {
        title: "Moolva Books",
        description: "Smart invoicing & accounting made simple",
        href: "#books",
        icon: DollarSign,
        color: "text-blue-600",
    },
    {
        title: "Moolva AI Chat",
        description: "24/7 AI-powered customer & team support",
        href: "#ai-chat",
        icon: MessageSquare,
        color: "text-blue-600",
    },
    {
        title: "Moolva Email",
        description: "Secure, professional business email platform",
        href: "/moolva-bulk-email",
        icon: Mail,
        color: "text-blue-600",
    },
    {
        title: "Moolva ID Card Manager",
        description: "Design & manage staff ID cards easily with no stress",
        href: "#id",
        icon: IdCard,
        color: "text-blue-600",
    },
    {
        title: "Moolva HR",
        description: "Recruitment, payroll & employee management",
        href: "#hr",
        icon: UserCog,
        color: "text-blue-600",
    },
    {
        title: "Moolva Calendar",
        description: "Easy appointment booking & scheduling",
        href: "#calendar",
        icon: Calendar,
        color: "text-blue-600",
    },
    {
        title: "Moolva CRM",
        description: "Track leads & grow customer relationships",
        href: "moolva-crm",
        icon: PanelsTopLeft,
        color: "text-blue-600",
    },
]

function MenuCard({
    title,
    description,
    href,
    icon: Icon,
    color,
}: {
    title: string
    description: string
    href: string
    icon: React.ComponentType<{ className?: string }>
    color: string
}) {
    return (
        <DropdownMenuItem asChild className="p-0 focus:bg-transparent">
            <Link
                href={href}
                className="flex w-full items-start gap-4 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200 group"
            >
                <div className="flex-shrink-0">
                    <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="font-bold text-gray text-lg mb-1 group-hover:text-blue-600 transition-colors">
                        {title}
                    </div>
                    <div className="text-sm text-ash leading-relaxed">
                        {description}
                    </div>
                </div>
            </Link>
        </DropdownMenuItem>
    )
}

export default function ProductsMegaMenu() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="group inline-flex items-center gap-1 px-3 py-2 text-xl font-semibold text-gray hover:text-gray-900 rounded-md">
                    Products
                    <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="center"
                className="w-[1200px] p-8 bg-white border border-gray-200 shadow-2xl rounded-2xl mt-8"
                sideOffset={8}
            >
                <div className="grid grid-cols-3 gap-8">
                    <div className="space-y-4">
                        {products.slice(0, 3).map((p) => (
                            <MenuCard key={p.title} {...p} />
                        ))}
                    </div>
                    <div className="space-y-4">
                        {products.slice(3, 6).map((p) => (
                            <MenuCard key={p.title} {...p} />
                        ))}
                    </div>
                    <div className="space-y-4">
                        {products.slice(6).map((p) => (
                            <MenuCard key={p.title} {...p} />
                        ))}
                    </div>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

// Export products array for use in mobile menu
export { products }