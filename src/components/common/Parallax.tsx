"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { PropsWithChildren } from "react"

type ParallaxProps = PropsWithChildren<{
    /**
     * Multiplier applied to the page scroll position (px).
     * Positive values move element down; negative moves up.
     * Recommended range: -0.5 to 0.5
     */
    speed?: number
    className?: string
}>

export default function Parallax({ children, speed = -0.15, className }: ParallaxProps) {
    const { scrollY } = useScroll()
    const y = useTransform(scrollY, (v) => v * speed)

    return (
        <motion.div style={{ y }} className={className}>
            {children}
        </motion.div>
    )
}


