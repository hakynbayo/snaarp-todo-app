"use client"

import Header from "@/components/layout/Header"
import HomePage from "../components/features/home/HomePage"
import Footer from "@/components/layout/Footer"



export default function Page() {
    return (
        <div className="pt-4 md:mt-0">
            <Header />
            <HomePage />
            <Footer />
        </div>
    )
}


