"use client"

import Image from "next/image"

export default function HeroVisual() {
    return (
        <div className="relative mx-auto w-full pb-6 md:pb-10">
            {/* Placeholder responsive block; replace src with real images later */}
            <div className="relative w-full overflow-hidden ">
                <Image
                    src="/images/Hero.png"
                    alt="Moolva platform devices"
                    width={940}
                    height={756}
                    // fill
                    // sizes="(min-width: 1024px) 900px, 100vw"
                    className="object-contain p-6"
                    priority
                />
            </div>
        </div>
    )
}


