'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'How long should I wear the posture corrector each day?',
    answer:
      'We recommend starting with 20–30 minutes a day and gradually increasing to 1–2 hours as your posture improves. Consistency matters more than duration.',
  },
  {
    question: 'Can I wear it under my clothes?',
    answer:
      'Yes! PosturePro™ is made with lightweight, breathable materials that fit comfortably under most shirts and tops.',
  },
  {
    question: 'Is it suitable for both men and women?',
    answer:
      'Absolutely. The design is fully adjustable and fits most body types — perfect for men and women alike.',
  },
  {
    question: 'Will it really fix my posture permanently?',
    answer:
      'PosturePro™ helps train your muscles and spine alignment over time. Combined with stretching and good habits, you can see long-term posture improvement.',
  },
  {
    question: 'What is your return policy?',
    answer:
      'We offer a 30-day money-back guarantee. If you’re not satisfied, contact us for a full refund — no questions asked!',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="bg-gradient-to-br from-green-200 via-white to-green-100">
      <main className="max-w-4xl mx-auto px-6 py-24 pt-28 sm:pt-32 pb-12 text-gray-800">

        {/* Header */}
        <motion.section
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h1
            className="text-4xl font-bold text-green-600 mb-4 cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            whileHover={{ scale: 1.05, color: '#16a34a' }}
          >
            Frequently Asked Questions
          </motion.h1>

          <motion.p
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Find quick answers to common questions about our posture corrector.
          </motion.p>
        </motion.section>

        {/* FAQ List */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-md rounded-2xl border border-gray-100 overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 15 }}
              whileHover={{
                scale: 1.02,
                boxShadow: '0px 10px 25px rgba(34,197,94,0.2)',
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left font-medium text-gray-900 hover:bg-green-50 transition"
              >
                {faq.question}

                {openIndex === index ? (
                  <ChevronUp className="text-green-600" />
                ) : (
                  <ChevronDown className="text-gray-500" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="px-5 pb-5 text-gray-700 border-t border-gray-100"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 mb-3">Still have questions?</p>

          <motion.a
            href="/contact"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 inline-block"
            whileHover={{ scale: 1.05, boxShadow: '0px 10px 25px rgba(34,197,94,0.3)' }}
            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
          >
            Contact Our Support Team
          </motion.a>
        </motion.div>
      </main>
      {/* ================= TESTIMONIALS ================= */}
<section className="py-20 bg-gradient-to-tr from-green-100 to-white">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <motion.h2
      className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      What Customers Are Saying
    </motion.h2>

    <div className="grid md:grid-cols-3 gap-6">
      {[
        { text: "PosturePro improved my back in just 2 weeks!", author: "Sarah M." },
        { text: "Comfortable & effective, I wear it daily.", author: "John D." },
        { text: "Highly recommended for anyone with desk jobs.", author: "Emma W." },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="bg-white p-6 rounded-2xl shadow-md"
          whileHover={{ scale: 1.03 }}
        >
          <p className="text-gray-700 italic mb-4">“{item.text}”</p>
          <div className="text-green-700 font-semibold text-right">{item.author}</div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

    </div>
  )
}
