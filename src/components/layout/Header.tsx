"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu as MenuIcon } from "lucide-react"
import { Separator } from "@radix-ui/react-dropdown-menu"
import { Button } from "../ui/button"
import { SheetTrigger, SheetContent, Sheet } from "../ui/sheet"
import ProductsMegaMenu, { products } from "../ui/ProductsMegaMenu"
import SolutionsMegaMenu, { solutions } from "../ui/SolutionsMegaMenu"

type NavItem = {
  href: string
  label: string
}

const primaryNav: NavItem[] = [
  { href: "#resources", label: "Resources" },
  { href: "#pricing", label: "Pricing" },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 rounded-xl z-50 w-full md:w-[85%] py-4 mx-auto border-b shadow-md bg-white ">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex justify-between items-center gap-3">
          <Link href="/" className="text-4xl font-bold tracking-tight">
            Moolva
          </Link>

        </div>

        <div className="flex justify-between  items-center gap-2">

          {/* Desktop navigation */}
          <nav className="hidden items-center text-xl font-semibold gap-1 md:flex">
            <ProductsMegaMenu />
            <SolutionsMegaMenu />
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-xl font-semibold text-gray hover:bg-gray-100 hover:text-gray-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="#signin" className="hidden md:inline-block">
            <Button variant="default">SIGN IN</Button>
          </Link>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <MenuIcon className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <div className="px-5 py-4">
                <Link href="/" onClick={() => setOpen(false)} className="text-xl font-semibold">
                  Moolva
                </Link>
              </div>
              <Separator />
              <div className="space-y-1 p-2">
                <div className="px-3 py-2 text-xs font-semibold uppercase text-gray dark:text-gray-400">
                  Products
                </div>
                <div className="grid grid-cols-1 gap-1 px-1">
                  {products.map((p) => (
                    <Link
                      key={p.title}
                      href={p.href}
                      onClick={() => setOpen(false)}
                      className="flex items-start gap-3 rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <p.icon className="mt-0.5 h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium">{p.title}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">{p.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Separator className="my-2" />
                <div className="px-3 py-2 text-xs font-semibold uppercase text-gray dark:text-gray-400">
                  Solutions
                </div>
                <div className="grid grid-cols-1 gap-1 px-1">
                  {solutions.map((s) => (
                    <Link
                      key={s.title}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className="flex items-start gap-3 rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <div>
                        <div className="font-medium">{s.title}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">{s.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Separator className="my-2" />
                {primaryNav.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="px-2 pt-2">
                  <Button className="w-full" asChild>
                    <Link href="#signin" onClick={() => setOpen(false)}>
                      SIGN IN
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
