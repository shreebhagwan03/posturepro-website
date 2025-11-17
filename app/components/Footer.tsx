'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      className="bg-green-100 border-t border-gray-100 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8 text-gray-700">

        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
        >
          <h2 className="text-2xl font-bold text-green-600 mb-3 cursor-pointer hover:scale-105 transition-transform duration-300">
            PosturePro
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Helping you stand tall, live pain-free, and move confidently — every day.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { name: 'Home', href: '/' },
              { name: 'Product', href: '/Product' },
              { name: 'About Us', href: '/About' },
              { name: 'Contact', href: '/Contact' },
              { name: 'FAQs', href: '/Faq' },
            ].map((link, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 5, color: '#16a34a' }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <Link href={link.href} className="transition">
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-semibold text-gray-900 mb-3">Support</h3>
          <ul className="space-y-2">
            {[
              'Shipping Policy',
              'Return Policy',
              'Privacy Policy',
              'Terms of Service',
            ].map((text, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 5, color: '#16a34a' }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <a href="#" className="transition">{text}</a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-semibold text-gray-900 mb-3">Follow Us</h3>
          <div className="flex gap-4">
            {[
              { icon: Facebook, href: '#' },
              { icon: Instagram, href: '#' },
              { icon: Twitter, href: '#' },
              { icon: Mail, href: 'mailto:support@posturepro.com' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="text-gray-500 hover:text-green-600 transition"
              >
                <social.icon size={22} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        className="border-t border-gray-200 text-center py-4 text-sm text-gray-500"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        © {new Date().getFullYear()} PosturePro. All rights reserved.
      </motion.div>
    </motion.footer>
  )
}
