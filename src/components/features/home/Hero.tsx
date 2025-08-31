"use client"

import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "../../ui/button"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function Hero() {
    const rotatingWords = ["Growth", "Efficiency", "Simplicity"]
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const id = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % rotatingWords.length)
        }, 3000)
        return () => clearInterval(id)
    }, [rotatingWords.length])

    return (
        <div className="mx-auto max-w-7xl px-4 py-6">
            <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-ash">
                    The #1 choice for scaling companies
                </p>

                <h1 className="mt-3 text-primary leading-[1.05]">
                    The All-in-One
                    <br className="hidden sm:block" />
                    Platform Built for
                </h1>

                <div className="mt-2 h-[66px] overflow-hidden">
                    <motion.div
                        animate={{ y: `-${activeIndex * 66}px` }}
                        transition={{ type: "tween", stiffness: 140, damping: 18, repeat: Infinity, repeatDelay: 2000 }}
                        className="flex flex-col"
                    >
                        {rotatingWords.map((word) => (
                            <div key={word} className="h-[66px]">
                                <h1 className="text-blue">{word}</h1>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-gray">
                    One powerful suite. Unlimited potential. Moolva brings your accounting,
                    communication, scheduling, HR, and CRM together — so you can focus on what
                    matters most.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button size="lg" className="rounded-sm bg-[#6C757F] px-6 py-5" asChild>
                        <Link href="#get-started">
                            TRY FOR FREE
                            <ArrowRight className="ml-1.5 h-4 w-4" />
                        </Link>
                    </Button>

                    <Button variant="outline" size="lg" className="text-soft-blue bg-transparent rounded-sm px-6 py-5" asChild>
                        <Link href="#explore">
                            EXPLORE THE SUITE
                            <Sparkles className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}


