'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() // current route

  const links = [
    { href: '/', label: 'Home' },
    { href: '/Product', label: 'Product' },
    { href: '/About', label: 'About Us' },
    { href: '/Contact', label: 'Contact' },
    { href: '/Faq', label: 'FAQs' },
  ]

  return (
    <nav className="w-full bg-green-100 shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-green-600">
          PosturePro
        </Link>

        {/* Desktop Menu */}
<div className="hidden md:flex gap-8 text-gray-700 font-medium">
  {links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className={`relative group transition-colors duration-300 ${
        pathname === link.href ? 'text-green-600' : 'hover:text-green-600'
      }`}
    >
      {link.label}

      {/* Underline */}
      <span
        className={`
          absolute left-0 -bottom-1 h-[2px] bg-green-600 transition-all duration-300
          ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}
        `}
      />
    </Link>
  ))}
</div>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Items */}
      {open && (
        <div className="md:hidden flex flex-col items-center bg-white border-t border-gray-200 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`relative transition-colors duration-300 ${
                pathname === link.href ? 'text-green-600' : 'hover:text-green-600'
              }`}
            >
              {link.label}
              <span
                className={`
                  absolute left-0 -bottom-1 h-[2px] bg-green-600 transition-all duration-300
                  ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}
                `}
              />
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
