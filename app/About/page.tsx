'use client';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const container = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 15 } },
  };

  return (
    <div className='bg-gradient-to-br from-green-200 via-white to-green-100'>
    <main className="max-w-7xl mx-auto px-6 py-24 text-gray-800 ">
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
          About PosturePro
        </motion.h1>
        <motion.p className="text-gray-600 max-w-2xl mx-auto" variants={item}>
          Helping you stand tall, live pain-free, and feel confident — every single day.
        </motion.p>
      </motion.section>

      {/* Brand Story */}
      <motion.section
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
      >
        <motion.h2 className="text-2xl font-semibold text-gray-900 mb-4 cursor-pointer" variants={item} whileHover={{ scale: 1.03, color: '#16a34a' }}>
          Our Story
        </motion.h2>
        <motion.p className="text-gray-700 leading-relaxed" variants={item}>
          PosturePro was founded with one simple goal — to improve lives through better posture.
          We realized that poor posture leads to back pain, low confidence, and fatigue. So, we
          designed an effective, natural, and affordable posture corrector that helps you stay
          aligned and comfortable throughout your day.
        </motion.p>
        <motion.p className="text-gray-700 mt-4 leading-relaxed" variants={item}>
          What started as a small idea from a group of physiotherapists is now trusted by thousands
          of happy customers worldwide. Every product we make is guided by science, simplicity,
          and sustainability.
        </motion.p>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="mb-16 bg-green-50 p-8 rounded-2xl cursor-pointer"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.03, boxShadow: '0px 15px 40px rgba(34,197,94,0.2)' }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        viewport={{ once: true }}
      >
        <motion.h2 className="text-2xl font-semibold text-gray-900 mb-4" whileHover={{ scale: 1.03, color: '#16a34a' }}>
          Our Mission
        </motion.h2>
        <motion.p className="text-gray-700 leading-relaxed">
          Our mission is to empower people to take control of their health naturally.
          We believe in long-term wellness — not quick fixes. That’s why we focus on ergonomic
          design, durable materials, and real results that last.
        </motion.p>
      </motion.section>

      {/* Values Section */}
      <motion.section
        className="grid md:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
      >
        {[
          { title: '🌿 Health First', desc: 'Every design we create supports natural alignment and long-term comfort.' },
          { title: '🤝 Trusted Quality', desc: 'We use premium, breathable materials tested by real physiotherapists.' },
          { title: '🌎 Sustainable Design', desc: 'Our packaging and materials are eco-conscious and responsibly sourced.' },
        ].map((val, idx) => (
          <motion.div
            key={idx}
            className="p-6 bg-white shadow-md rounded-2xl text-center border border-gray-100 cursor-pointer"
            variants={item}
            whileHover={{ scale: 1.05, y: -5, boxShadow: '0px 15px 40px rgba(34,197,94,0.2)' }}
            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
          >
            <h3 className="text-xl font-semibold text-green-600 mb-3">{val.title}</h3>
            <p className="text-gray-600">{val.desc}</p>
          </motion.div>
        ))}
      </motion.section>
    </main>
    </div>
  );
}
