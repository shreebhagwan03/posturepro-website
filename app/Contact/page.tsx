'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for reaching out! We’ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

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
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 120, damping: 15 },
    },
  }

  return (
    <div className="bg-gradient-to-br from-green-200 via-white to-green-100">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-12 text-gray-800">


        {/* Header */}
        <motion.section
          className="text-center mb-12 sm:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
        >
          <motion.h1
            className="text-3xl sm:text-4xl font-bold text-green-600 mb-3 cursor-pointer"
            variants={item}
            whileHover={{ scale: 1.05, color: '#16a34a' }}
          >
            Contact Us
          </motion.h1>

          <motion.p
            className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base"
            variants={item}
          >
            Have a question, feedback, or just want to say hello? We’d love to hear from you.
          </motion.p>
        </motion.section>

        {/* Form + Info */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
        >
          {/* Left Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white w-full p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100 space-y-6"
            variants={item}
            whileHover={{ scale: 1.02, boxShadow: '0px 15px 40px rgba(34,197,94,0.2)' }}
          >
            <motion.div variants={item}>
              <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                Full Name
              </label>
              <motion.input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base focus:ring-2 focus:ring-green-400 outline-none"
                whileFocus={{ scale: 1.02, borderColor: '#16a34a' }}
              />
            </motion.div>

            <motion.div variants={item}>
              <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                Email Address
              </label>
              <motion.input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base focus:ring-2 focus:ring-green-400 outline-none"
                whileFocus={{ scale: 1.02, borderColor: '#16a34a' }}
              />
            </motion.div>

            <motion.div variants={item}>
              <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                Message
              </label>
              <motion.textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Type your message..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base focus:ring-2 focus:ring-green-400 outline-none resize-none"
                whileFocus={{ scale: 1.02, borderColor: '#16a34a' }}
              ></motion.textarea>
            </motion.div>

            <motion.button
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition w-full text-sm sm:text-base"
              whileHover={{ scale: 1.05, boxShadow: '0px 10px 25px rgba(34,197,94,0.3)' }}
            >
              Send Message
            </motion.button>
          </motion.form>

          {/* Right Info Section */}
          <motion.div className="space-y-6 sm:space-y-8" variants={item}>
            <motion.div variants={item}>
              <h2
                className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 cursor-pointer"
                whileHover={{ scale: 1.03, color: '#16a34a' }}
              >
                Get in Touch
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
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
                className="bg-green-50 p-4 sm:p-6 rounded-2xl cursor-pointer"
                variants={item}
                whileHover={{ scale: 1.03, y: -5, boxShadow: '0px 15px 40px rgba(34,197,94,0.2)' }}
              >
                <h3 className="text-base sm:text-lg font-semibold text-green-700 mb-1 sm:mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base">{info.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
