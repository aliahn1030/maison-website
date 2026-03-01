"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "브랜드 소개", href: "#about" },
  { label: "핵심 가치", href: "#values" },
  { label: "컬렉션", href: "#collection" },
  { label: "회사 현황", href: "#stats" },
  { label: "채용정보", href: "/careers" },
  { label: "문의하기", href: "#contact" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl tracking-widest text-foreground">
          MAISON
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center bg-primary text-primary-foreground text-sm tracking-wide px-6 py-2.5 transition-opacity hover:opacity-90"
        >
          Contact
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-background px-6 pb-6" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground py-2"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground py-2"
                >
                  {link.label}
                </a>
              )
            )}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center bg-primary text-primary-foreground text-sm tracking-wide px-6 py-2.5 mt-2"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
