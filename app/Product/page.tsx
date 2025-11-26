'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRef } from 'react'; 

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
    const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300; // px to scroll per click
      scrollRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const products = [
    { img: "/images/img10.webp", title: "Smart Posture Sensor", price: "$79.99" },
    { img: "/images/img11.webp", title: "Lumbar Back Belt", price: "$39.99" },
    { img: "/images/img12.webp", title: "Ergonomic Seat Cushion", price: "$29.99" },
    { img: "/images/img13.jpg", title: "Kids Posture Corrector", price: "$34.99" },
    { img: "/images/img14.webp", title: "Shoulder Brace PRO", price: "$44.99" },
    { img: "/images/img15.jpg", title: "Fitness Posture Band", price: "$24.99" },
  ];


  return (
    <main className="overflow-x-hidden w-full">
<section className="w-full mx-auto px-6 py-20 sm:py-28 bg-gradient-to-br from-green-200 via-white to-green-100">
  {/* PRODUCT SECTION */}
  <motion.div
    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto"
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
      transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
    >
      <img
        src="/images/img8.jpg"
        alt="Posture Corrector"
        className="rounded-2xl shadow-lg w-full max-w-sm sm:max-w-md lg:max-w-lg cursor-pointer"
      />
    </motion.div>

    {/* Text Content */}
    <motion.div
      className="text-center lg:text-left"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 120, delay: 0.2 }}
    >
      <motion.h1
        className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
        whileHover={{ scale: 1.03, color: "#16a34a" }}
      >
        PosturePro™ Back Support Corrector
      </motion.h1>

      <motion.p
        className="text-gray-600 mb-6 text-sm sm:text-base max-w-md mx-auto lg:mx-0"
        whileHover={{ scale: 1.02 }}
      >
        Improve your posture, relieve back pain, and boost your confidence naturally.
        Designed by health experts to help you stand tall and feel your best every day.
      </motion.p>

      <motion.ul
        className="text-gray-700 space-y-2 mb-6 text-sm sm:text-base max-w-md mx-auto lg:mx-0"
      >
        <motion.li whileHover={{ scale: 1.05, x: 5 }}>Supports back & shoulder alignment</motion.li>
        <motion.li whileHover={{ scale: 1.05, x: 5 }}>Breathable & adjustable straps</motion.li>
        <motion.li whileHover={{ scale: 1.05, x: 5 }}>Lightweight & comfortable</motion.li>
        <motion.li whileHover={{ scale: 1.05, x: 5 }}>Recommended by physiotherapists</motion.li>
      </motion.ul>

      <motion.div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
        <span className="text-2xl sm:text-3xl font-semibold text-green-600">$49.99</span>
        <span className="text-gray-400 line-through">$69.99</span>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold w-full sm:w-auto shadow-md hover:shadow-lg"
      >
        Add to Cart
      </motion.button>

      <motion.div className="mt-6 text-gray-600 text-sm space-y-1">
        <p>⭐ Rated 4.8/5 by 2,000+ customers</p>
        <p>🚚 Free shipping on all orders</p>
        <p>🔒 30-day money-back guarantee</p>
      </motion.div>
    </motion.div>

  </motion.div>
</section>

      {/* TESTIMONIALS SECTION */}
<section className="max-w-full mx-auto relative px-2 sm:px-4 bg-gradient-to-br from-green-200 via-white to-green-100 
  pt-16 pb-24 sm:pt-10 sm:pb-16">

  <motion.h2
    className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-12 sm:mb-10"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
  >
    What Our Customers Say
  </motion.h2>

  <div className="relative flex flex-col items-center justify-center">

    {/* Cards Container */}
    <div className="flex gap-4 sm:gap-6 justify-center w-full overflow-hidden py-8 sm:py-6">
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
    <div className="flex sm:hidden gap-6 mt-6">
      <button
  onClick={prev}
  className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full"
>

        ←
      </button>
    <button
  onClick={next}
  className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full"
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

      {/* ================= PHYSIO RECOMMENDATION ================= */}
<section className="pt-20 pb-20 bg-gradient-to-br from-green-100 via-white to-green-100 w-full">
  <div className="w-full flex flex-col md:flex-row items-center gap-10 justify-center">

    <motion.img
      src="/images/img9.jpg"
      alt="Doctor recommendation"
      className="md:w-60 w-48 rounded-xl shadow-md"
      initial={{ x: -50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    />

    <motion.div
      initial={{ x: 50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="text-center md:text-left"
    >
      <h3 className="text-2xl font-bold text-gray-800">
        Recommended by Physiotherapists
      </h3>
      <p className="text-gray-600 mt-4 leading-relaxed max-w-lg">
        "PosturePro supports proper spinal alignment and provides consistent back
        support. Using it daily helps build long-term muscle memory and prevents
        future posture issues."
      </p>
    </motion.div>

  </div>
</section>

{/* ================= MORE PRODUCTS HORIZONTAL SCROLL ================= */}
 <section className="py-20 bg-gradient-to-br from-green-50 via-white to-green-200 ">
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12 text-center"
        >
          Explore More <span className="text-green-600">PosturePro™</span> Products
        </motion.h2>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide w-full max-w-full">

          {products.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="snap-start flex-shrink-0 w-72 h-96 relative rounded-3xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img src={item.img} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                <h3 className="font-bold text-lg">{item.title}</h3>
                <span className="text-green-400 font-semibold">{item.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Buttons */}
        <div className="hidden sm:flex justify-end mt-4 gap-2">
          <button
            onClick={() => scroll('left')}
            className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition"
          >
            ←
          </button>
          <button
            onClick={() => scroll('right')}
            className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition"
          >
            →
          </button>
        </div>
      </div>

      {/* Tailwind class to hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
    </main>
  );
}
