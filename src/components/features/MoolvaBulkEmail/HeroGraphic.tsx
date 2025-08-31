"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type HeroGraphicProps = {
    src: string;
    alt?: string;
    className?: string;
    priority?: boolean;
};

export function HeroGraphic({
    src,
    alt = "Product preview",
    className,
    priority = true,
}: HeroGraphicProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn("w-full", className)}
        >
            {/* Desktop view */}
            <div className="relative mx-auto max-w-6xl rounded-3xl border bg-background/70 backdrop-blur-sm shadow-lg hidden md:block">
                {/* decorative ring/gradient */}
                <div
                    aria-hidden
                    className="absolute inset-0 rounded-3xl [box-shadow:inset_0_0_0_1px_rgba(0,0,0,0.05)]"
                />
                {/* image container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl">
                    <Image
                        src={src}
                        alt={alt}
                        // fill
                        priority={priority}
                        width={1200}
                        height={940}
                    />
                    {/* subtle bottom fade like the mock */}
                    <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/70 to-transparent"
                    />
                </div>
            </div>

            {/* Mobile view */}
            <div className="relative mx-auto max-w-sm rounded-2xl border bg-background/70 backdrop-blur-sm shadow-lg md:hidden">
                {/* decorative ring/gradient */}
                <div
                    aria-hidden
                    className="absolute inset-0 rounded-2xl [box-shadow:inset_0_0_0_1px_rgba(0,0,0,0.05)]"
                />
                {/* image container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                        src={src}
                        alt={alt}
                        // fill
                        priority={priority}
                        width={600}
                        height={600}
                    />
                    {/* subtle bottom fade like the mock */}
                    <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background/70 to-transparent"
                    />
                </div>
            </div>
        </motion.div>
    );
}