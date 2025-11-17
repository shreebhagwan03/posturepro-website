'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

  // Get previous, current, next testimonial indices
  const getIndices = () => {
    const prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const nextIndex = (currentIndex + 1) % testimonials.length;
    return [prevIndex, currentIndex, nextIndex];
  };

  const [prevIndex, midIndex, nextIndex] = getIndices();
  return (
    <main className="max-w-full mx-auto px-6 py-24 bg-gradient-to-br from-green-200 via-white to-green-100 ">
  <motion.div
      className="grid md:grid-cols-2 gap-12 items-center"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.2
          }
        }
      }}
    >
      {/* Product Image */}
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
        whileHover={{ scale: 1.05, boxShadow: '0px 20px 40px rgba(34,197,94,0.3)' }}
      >
        <img
          src="/images/Image1.webp"
          alt="Posture Corrector"
          className="rounded-2xl shadow-lg w-full max-w-lg ml-9 cursor-pointer"
        />
      </motion.div>

      {/* Product Details */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 120, delay: 0.2 }}
      >
        <motion.h1
          className="text-3xl font-bold text-gray-900 mb-3 cursor-pointer"
          whileHover={{ scale: 1.03, color: '#16a34a' }} // green on hover + slight zoom
          transition={{ type: 'spring', stiffness: 150 }}
        >
          PosturePro™ Back Support Corrector
        </motion.h1>

        <motion.p
          className="text-gray-600 mb-6 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 150 }}
        >
          Improve your posture, relieve back pain, and boost your confidence naturally.
          Designed by health experts to help you stand tall and feel your best every day.
        </motion.p>

        <motion.ul
          className="list-disc ml-6 text-gray-700 space-y-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <motion.li whileHover={{ scale: 1.05, x: 5 }} transition={{ type: 'spring', stiffness: 150 }}>
            ✅ Supports back and shoulder alignment
          </motion.li>
          <motion.li whileHover={{ scale: 1.05, x: 5 }} transition={{ type: 'spring', stiffness: 150 }}>
            ✅ Breathable & adjustable straps
          </motion.li>
          <motion.li whileHover={{ scale: 1.05, x: 5 }} transition={{ type: 'spring', stiffness: 150 }}>
            ✅ Lightweight and comfortable to wear
          </motion.li>
          <motion.li whileHover={{ scale: 1.05, x: 5 }} transition={{ type: 'spring', stiffness: 150 }}>
            ✅ Recommended by physiotherapists
          </motion.li>
        </motion.ul>

        <motion.div
          className="flex items-center gap-4 mb-6 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 150 }}
        >
          <span className="text-3xl font-semibold text-green-600">$49.99</span>
          <span className="text-gray-400 line-through">$69.99</span>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Add to Cart
        </motion.button>

        <motion.div
          className="mt-8 text-gray-600 text-sm space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.p whileHover={{ x: 2 }}>⭐ Rated 4.8/5 by 2,000+ happy customers</motion.p>
          <motion.p whileHover={{ x: 2 }}>🚚 Free shipping on all orders</motion.p>
          <motion.p whileHover={{ x: 2 }}>🔒 30-day money-back guarantee</motion.p>
        </motion.div>
      </motion.div>
    </motion.div>

      {/* Reviews Section */}
  <section className="mt-20 max-w-6xl mx-auto relative px-4">
         <motion.h2
      className="text-2xl font-bold text-center text-gray-900 mb-12 cursor-pointer"
      initial={{ opacity: 0, y: 30 }} // scroll entry effect
      whileInView={{ opacity: 1, y: 0 }} // appear on viewport
      viewport={{ once: true, amount: 0.5 }}
      whileHover={{ scale: 1.05, color: '#16a34a' }} // hover effect
      transition={{ type: 'spring', stiffness: 150, damping: 15, duration: 0.6 }}
    >
      What Our Customers Say
    </motion.h2>

      <div className="relative flex items-center justify-center">
        {/* Left Button */}
        <button
          onClick={prev}
          className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full hover:bg-green-700 z-10"
        >
          &#8592;
        </button>

        {/* Cards Container */}
<div className="flex gap-6 justify-center w-full overflow-hidden m-5">
  {[prevIndex, midIndex, nextIndex].map((i, idx) => {
    const isCenter = i === midIndex;
    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: isCenter ? 1.05 : 0.9, y: isCenter ? -10 : 0 }}
        whileHover={{
          scale: isCenter ? 1.1 : 0.95,     // center card zoom more, side cards zoom slightly
          y: isCenter ? -15 : -5,           // lift card on hover
          boxShadow: "0px 15px 40px rgba(34,197,94,0.3)", // stronger shadow
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 min-w-[250px] max-w-sm cursor-pointer"
      >
        <p className="text-gray-600 italic mb-4">“{testimonials[i].text}”</p>
        <div className="font-semibold text-green-700 text-right">– {testimonials[i].author}</div>
      </motion.div>
    );
  })}
</div>


        {/* Right Button */}
        <button
          onClick={next}
          className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full hover:bg-green-700 z-10"
        >
          &#8594;
        </button>
      </div>
    </section>
    </main>
  )
}
