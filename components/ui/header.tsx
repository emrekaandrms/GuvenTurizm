'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import MobileMenu from './mobile-menu'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/" className="block group" aria-label="Güven Turizm">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://emrekaandurmus.s3.eu-central-1.amazonaws.com/IMG_6188.png"
                    alt="Güven Turizm"
                    className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="#kurumsal"
              className="nav-link px-5 py-2.5"
            >
              Kurumsal
            </Link>
            <Link
              href="#hizmetler"
              className="nav-link px-5 py-2.5"
            >
              Hizmetler
            </Link>
            <Link
              href="#hakkimizda"
              className="nav-link px-5 py-2.5"
            >
              Hakkımızda
            </Link>
            <Link
              href="#iletisim"
              className="ml-4 btn-primary !py-3 !px-6 text-sm"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                İletişim
              </span>
            </Link>
          </nav>

          {/* Mobile Menu */}
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
