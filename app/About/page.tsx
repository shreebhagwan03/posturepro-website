'use client';
import { Variants, motion } from 'framer-motion';
export default function AboutPage() {
const container: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
};

  return (
<div className="bg-gradient-to-br from-green-200 via-white to-green-100">
  <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-40 pb-12 sm:pb-20 text-gray-800">


    {/* Header */}
    <motion.section
      className="text-center mb-12 sm:mb-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={container}
    >
      <motion.h1
        className="text-3xl sm:text-4xl font-bold text-green-600 mb-3 sm:mb-4 cursor-pointer"
        variants={item}
        whileHover={{ scale: 1.05, color: '#16a34a' }}
      >
        About PosturePro
      </motion.h1>
      <motion.p className="text-gray-600 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base" variants={item}>
        Helping you stand tall, live pain-free, and feel confident — every single day.
      </motion.p>
    </motion.section>

    {/* Brand Story */}
    <motion.section
      className="mb-12 sm:mb-16 px-1 sm:px-0"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={container}
    >
      <motion.h2
        className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4 cursor-pointer"
        variants={item}
        whileHover={{ scale: 1.03, color: '#16a34a' }}
      >
        Our Story
      </motion.h2>

      <motion.p className="text-gray-700 leading-relaxed text-sm sm:text-base" variants={item}>
        PosturePro was founded with one simple goal — to improve lives through better posture.
        We realized that poor posture leads to back pain, low confidence, and fatigue. So, we
        designed an effective, natural, and affordable posture corrector that helps you stay
        aligned and comfortable throughout your day.
      </motion.p>

      <motion.p className="text-gray-700 mt-3 sm:mt-4 leading-relaxed text-sm sm:text-base" variants={item}>
        What started as a small idea from a group of physiotherapists is now trusted by thousands
        of happy customers worldwide. Every product we make is guided by science, simplicity,
        and sustainability.
      </motion.p>
    </motion.section>

    {/* Mission Section */}
    <motion.section
      className="mb-12 sm:mb-16 bg-green-50 p-6 sm:p-8 rounded-2xl cursor-pointer"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.03,
        boxShadow: '0px 15px 40px rgba(34,197,94,0.2)'
      }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4"
        whileHover={{ scale: 1.03, color: '#16a34a' }}
      >
        Our Mission
      </motion.h2>

      <motion.p className="text-gray-700 leading-relaxed text-sm sm:text-base">
        Our mission is to empower people to take control of their health naturally.
        We believe in long-term wellness — not quick fixes. That’s why we focus on ergonomic
        design, durable materials, and real results that last.
      </motion.p>
    </motion.section>

    {/* Values Section */}
    <motion.section
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={container}
    >
      {[
        { title: '🌿 Health First', desc: 'Supports natural alignment and long-term comfort.' },
        { title: '🤝 Trusted Quality', desc: 'Premium breathable materials tested by professionals.' },
        { title: '🌎 Sustainable Design', desc: 'Eco-friendly packaging and responsible sourcing.' },
      ].map((val, idx) => (
        <motion.div
          key={idx}
          className="p-5 sm:p-6 bg-white shadow-md rounded-2xl text-center border border-gray-100 cursor-pointer"
          variants={item}
          whileHover={{
            scale: 1.05,
            y: -5,
            boxShadow: '0px 15px 40px rgba(34,197,94,0.2)'
          }}
          transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        >
          <h3 className="text-lg sm:text-xl font-semibold text-green-600 mb-2 sm:mb-3">{val.title}</h3>
          <p className="text-gray-600 text-sm sm:text-base">{val.desc}</p>
        </motion.div>
      ))}
    </motion.section>

  </main>
</div>

  );
}
