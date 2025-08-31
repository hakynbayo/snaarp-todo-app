"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function MoolvaCrm() {
    return (
        <section className="relative w-full py-20 px-6">
            <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* LEFT: INTEGRATION IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative flex items-center justify-center"
                >
                    <Image
                        src="/images/crm/Integration.svg"
                        alt="CRM Integration Workflow"
                        width={727}
                        height={648}
                        className="w-full h-auto object-contain"
                    />
                </motion.div>

                {/* RIGHT: TEXT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col items-start justify-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                        One Click to a Smarter Workflow
                    </h2>
                    <p className="mt-4 text-base text-muted-foreground max-w-md">
                        Moolva CRM integrates seamlessly with the tools you already use—
                        so you can keep your workflows connected, your data synced, and
                        your team in the loop.
                    </p>
                    <Button
                        size="lg"
                        className="mt-6 rounded-full shadow-md"
                    >
                        Learn More
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
