'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for reaching out! We’ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  // Variants for staggered sections
  const container = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.2 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 15 } },
  }

  return (
    <div className='bg-gradient-to-br from-green-200 via-white to-green-100'>
    <main className="max-w-7xl mx-auto px-6 py-24 text-gray-800">
      {/* Header */}
      <motion.section
        className="text-center mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
      >
        <motion.h1
          className="text-4xl font-bold text-green-600 mb-4 cursor-pointer"
          variants={item}
          whileHover={{ scale: 1.05, color: '#16a34a' }}
        >
          Contact Us
        </motion.h1>
        <motion.p className="text-gray-600 max-w-2xl mx-auto" variants={item}>
          Have a question, feedback, or just want to say hello? We’d love to hear from you.
        </motion.p>
      </motion.section>

      {/* Contact Form & Info */}
      <motion.div
        className="grid md:grid-cols-2 gap-12 items-start"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
      >
        {/* Left: Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 space-y-6 w-[500px]"
          variants={item}
          whileHover={{ scale: 1.02, boxShadow: '0px 15px 40px rgba(34,197,94,0.2)' }}
          transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        >
          <motion.div variants={item}>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <motion.input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
              whileFocus={{ scale: 1.02, borderColor: '#16a34a' }}
              transition={{ type: 'spring', stiffness: 150, damping: 15 }}
            />
          </motion.div>

          <motion.div variants={item}>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <motion.input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
              whileFocus={{ scale: 1.02, borderColor: '#16a34a' }}
              transition={{ type: 'spring', stiffness: 150, damping: 15 }}
            />
          </motion.div>

          <motion.div variants={item}>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <motion.textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Type your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none resize-none"
              whileFocus={{ scale: 1.02, borderColor: '#16a34a' }}
              transition={{ type: 'spring', stiffness: 150, damping: 15 }}
            ></motion.textarea>
          </motion.div>

          <motion.button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition w-full"
            whileHover={{ scale: 1.05, boxShadow: '0px 10px 25px rgba(34,197,94,0.3)' }}
            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
          >
            Send Message
          </motion.button>
        </motion.form>

        {/* Right: Info Section */}
        <motion.div className="space-y-8" variants={item}>
          <motion.div variants={item}>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3 cursor-pointer" whileHover={{ scale: 1.03, color: '#16a34a' }}>
              Get in Touch
            </h2>
            <p className="text-gray-600">
              You can reach out to our support team anytime — we usually respond within 24 hours.
            </p>
          </motion.div>

          {[
            { title: '📍 Address', desc: 'PosturePro HQ, Health Street, New Delhi, India' },
            { title: '📞 Phone', desc: '+91 98765 43210' },
            { title: '✉️ Email', desc: 'support@posturepro.com' },
          ].map((info, idx) => (
            <motion.div
              key={idx}
              className="bg-green-50 p-6 rounded-2xl cursor-pointer"
              variants={item}
              whileHover={{ scale: 1.03, y: -5, boxShadow: '0px 15px 40px rgba(34,197,94,0.2)' }}
              transition={{ type: 'spring', stiffness: 150, damping: 15 }}
            >
              <h3 className="text-lg font-semibold text-green-700 mb-2">{info.title}</h3>
              <p className="text-gray-700">{info.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </main>
    </div>
  )
}
