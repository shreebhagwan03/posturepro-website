'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  { text: "I’ve been using this posture corrector for 3 weeks, and my back pain is almost gone! Super comfortable and effective.", author: "Sarah M." },
  { text: "This product changed my daily routine for the better. I feel more confident and pain-free!", author: "John D." },
  { text: "Comfortable, easy to use, and really works! My posture has improved a lot.", author: "Emma W." },
  { text: "High quality, fits perfectly, and provides excellent support. Highly recommended!", author: "Alex P." },
  { text: "Noticeable difference in my posture and energy levels. Really worth it!", author: "Priya S." },
];

export default function ProductPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const getIndices = () => {
    const prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const nextIndex = (currentIndex + 1) % testimonials.length;
    return [prevIndex, currentIndex, nextIndex];
  };

  const [prevIndex, midIndex, nextIndex] = getIndices();

  return (
    <main className="max-w-full mx-auto px-4 sm:px-6 py-16 pt-28 sm:pt-32 pb-12 sm:py-24 bg-gradient-to-br from-green-200 via-white to-green-100">
      
      {/* PRODUCT SECTION */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } }
        }}
      >
        
        {/* Product Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
        >
          <img
            src="/images/Image1.webp"
            alt="Posture Corrector"
            className="rounded-2xl shadow-lg w-full max-w-xs sm:max-w-md lg:max-w-lg cursor-pointer"
          />
        </motion.div>

        {/* Product Details */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 120, delay: 0.2 }}
        >
          <motion.h1
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
            whileHover={{ scale: 1.03, color: '#16a34a' }}
          >
            PosturePro™ Back Support Corrector
          </motion.h1>

          <motion.p
            className="text-gray-600 mb-6 text-sm sm:text-base"
            whileHover={{ scale: 1.02 }}
          >
            Improve your posture, relieve back pain, and boost your confidence naturally.
            Designed by health experts to help you stand tall and feel your best every day.
          </motion.p>

          <motion.ul
            className="list-disc ml-6 text-gray-700 space-y-2 mb-6 text-sm sm:text-base"
          >
            <motion.li whileHover={{ scale: 1.05, x: 5 }}>✅ Supports back & shoulder alignment</motion.li>
            <motion.li whileHover={{ scale: 1.05, x: 5 }}>✅ Breathable & adjustable straps</motion.li>
            <motion.li whileHover={{ scale: 1.05, x: 5 }}>✅ Lightweight & comfortable</motion.li>
            <motion.li whileHover={{ scale: 1.05, x: 5 }}>✅ Recommended by physiotherapists</motion.li>
          </motion.ul>

          <motion.div
            className="flex items-center gap-3 mb-6"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-2xl sm:text-3xl font-semibold text-green-600">$49.99</span>
            <span className="text-gray-400 line-through">$69.99</span>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold w-full sm:w-auto"
          >
            Add to Cart
          </motion.button>

          <motion.div className="mt-8 text-gray-600 text-sm space-y-1">
            <p>⭐ Rated 4.8/5 by 2,000+ customers</p>
            <p>🚚 Free shipping on all orders</p>
            <p>🔒 30-day money-back guarantee</p>
          </motion.div>
        </motion.div>

      </motion.div>

      {/* TESTIMONIALS SECTION */}
      <section className="mt-20 max-w-6xl mx-auto relative px-2 sm:px-4">

        <motion.h2
          className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          What Our Customers Say
        </motion.h2>

<div className="relative flex flex-col items-center justify-center">

  {/* Cards Container */}
  <div className="flex gap-4 sm:gap-6 justify-center w-full overflow-hidden py-6">
    {[prevIndex, midIndex, nextIndex].map((i) => {
      const isCenter = i === midIndex;
      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: isCenter ? 1.05 : 0.9 }}
          whileHover={{ scale: isCenter ? 1.1 : 0.95 }}
          className="bg-white p-4 sm:p-6 rounded-xl shadow-md border min-w-[180px] sm:min-w-[250px] max-w-xs"
        >
          <p className="text-gray-600 italic mb-4 text-sm sm:text-base">
            “{testimonials[i].text}”
          </p>
          <div className="font-semibold text-green-700 text-right text-sm sm:text-base">
            – {testimonials[i].author}
          </div>
        </motion.div>
      );
    })}
  </div>

  {/* Mobile Buttons (Bottom) */}
  <div className="flex sm:hidden gap-6 mt-3">
    <button
      onClick={prev}
      className="bg-green-600 text-white p-3 rounded-full"
    >
      ←
    </button>
    <button
      onClick={next}
      className="bg-green-600 text-white p-3 rounded-full"
    >
      →
    </button>
  </div>

  {/* Desktop Buttons (Side) */}
  <button
    onClick={prev}
    className="hidden sm:flex absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full"
  >
    ←
  </button>

  <button
    onClick={next}
    className="hidden sm:flex absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full"
  >
    →
  </button>
</div>

      </section>
    </main>
  );
}
