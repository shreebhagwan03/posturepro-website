'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    hover: {
      scale: 1.05,
      boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.1)',
      transition: { duration: 0.3 },
    },
  }

  return (
    <main className="mt-10 bg-gradient-to-br  from-green-200 via-white to-green-100 ">

<section className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-12 md:py-20">


        {/* Left Side Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2 text-center md:text-left"
        >
 <motion.h1
  className="text-5xl font-bold text-green-600 leading-tight mb-2"
  initial={{ opacity: 0, y: 40, rotateX: 30 }}
  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
  transition={{
    duration: 0.9,
    ease: [0.25, 0.1, 0.25, 1],
  }}
  whileHover={{
    scale: 1.08,
    // rotate: 1.5,
    textShadow: "0px 4px 10px rgba(34,197,94,0.3)",
    transition: { type: "spring", stiffness: 250, damping: 12 },
  }}
>
  Improve Your <span className="text-gray-800">Posture</span>
</motion.h1>


          <p className="text-gray-500 text-md mt-2 mb-4">
            Your daily support for better posture & pain-free confidence.
          </p>

          <motion.p
            className="text-gray-600 text-lg mb-8 max-w-lg mx-auto md:mx-0"
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 250, damping: 12 }}
          >
            Trusted by thousands of happy customers. Stand tall, feel confident, and move pain-free with PosturePro.
          </motion.p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/product"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition cursor-pointer"
              aria-label="Shop Now for PosturePro Products"
            >
              Shop Now
            </Link>
          </motion.div>

          {/* Trust Badges */}
          <div className="flex justify-center md:justify-start gap-6 mt-8 text-gray-600 text-sm">
            <div className="flex items-center gap-2">
              <span>🚚</span> Free Shipping
            </div>
            <div className="flex items-center gap-2">
              <span>🔄</span> Easy Returns
            </div>
            <div className="flex items-center gap-2">
              <span>💬</span> 24/7 Support
            </div>
          </div>
        </motion.div>

        {/* Right Side Image Section */}
 <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9 }}
    whileHover={{ scale: 1.05 }}
    className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
  >
    <motion.img
      src="/images/img1.webp"
      alt="Ergonomic posture corrector product"
      className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg rounded-2xl shadow-lg"
      loading="lazy"
    />
  </motion.div>


      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="bg-gradient-to-br from-green-100 via-white to-green-100 py-20 mt-10">
        <div className="max-w-6xl mx-auto px-6 text-center">

          {/* Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.05,
              textShadow: '0px 4px 10px rgba(0, 128, 0, 0.3)',
              transition: { type: 'spring', stiffness: 300, damping: 15 },
            }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-semibold text-gray-800 mb-10 cursor-default"
          >
            Why Choose <span className="text-green-600">PosturePro?</span>
          </motion.h2>

          {/* Features Grid */}
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  }}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="grid md:grid-cols-3 gap-10"
>
  {[
    {
      title: 'Comfort Fit',
      desc: 'Designed for all-day wear with breathable, skin-friendly material.',
      img: '/images/img2.jpg',
    },
    {
      title: 'Scientifically Proven',
      desc: 'Backed by research and approved by top physiotherapists for safe posture correction.',
      img: '/images/img3.webp',
    },
    {
      title: 'Adjustable Design',
      desc: 'One-size-fits-all flexibility with ergonomic shoulder and back support.',
      img: '/images/img4.jpg',
    },
  ].map((item, i) => (
    <motion.div
      key={i}
      variants={{
        hidden: { opacity: 0, y: 60 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: 'easeOut' },
        },
      }}
      whileHover={{
        scale: 1.08,
        rotate: 0.5,
        boxShadow: '0px 15px 35px rgba(34,197,94,0.25)',
        background:
          'linear-gradient(145deg, rgba(240,253,244,1) 0%, rgba(255,255,255,1) 100%)',
        transition: { type: 'spring', stiffness: 200, damping: 12 },
      }}
      whileTap={{ scale: 0.97 }}
      className="bg-white rounded-2xl shadow-md p-8 transition-all duration-500 cursor-default hover:-translate-y-2"
    >
      <motion.img
        src={item.img}
        alt={item.title}
        width={90}
        height={90}
        className="mx-auto mb-6 drop-shadow-md rounded-xl"
        loading="lazy"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      />

      <h3 className="text-xl font-semibold text-green-600 mb-3 text-center">
        {item.title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-3 text-center">
        {item.desc}
      </p>

      <div className="text-center">
        <Link
          href="/product"
          className="text-green-600 font-semibold mt-3 inline-block hover:underline"
        >
          Learn More →
        </Link>
      </div>
    </motion.div>
  ))}
</motion.div>


        </div>
      </section>
      {/* ================= BEST SELLING PRODUCTS ================= */}
<section className="py-20 bg-gradient-to-br from-green-100 via-white to-green-100">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <motion.h2
      initial={{ opacity: 0, y: -40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-3xl font-bold text-gray-800 mb-12"
    >
      Best Selling Products
    </motion.h2>

    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
      {[
        { name: "Posture Strap", price: "$29.99", img: "/images/img5.avif" },
        { name: "Smart Posture Sensor", price: "$59.99", img: "/images/img6.jpg" },
        { name: "Back Support Belt", price: "$39.99", img: "/images/img7.jpg" }
      ].map((item, index) => (
        <motion.div
          key={index}
          whileHover={{
            scale: 1.07,
            boxShadow: "0px 15px 30px rgba(0,0,0,0.15)",
             background:
          'linear-gradient(145deg, rgba(240,253,244,1) 0%, rgba(255,255,255,1) 100%)',
          }}
          className="hover:-translate-y-2 p-6 rounded-xl shadow-md transition cursor-pointer"
        >
          <img
            src={item.img}
            alt={item.name}
            className="rounded-lg h-48 w-full object-cover mb-5"
            loading="lazy"
          />
          <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
          <p className="text-green-600 font-bold mt-1">{item.price}</p>
          <Link
            href="/product"
            className="inline-block mt-4 px-5 py-2  text-green-400 rounded-full font-semibold hover:bg-green-700 hover:text-white"
          >
            Buy Now
          </Link>
        </motion.div>
      ))}
    </div>

  </div>
</section>
{/* ================= HOW IT WORKS ================= */}
{/* ================= HOW IT WORKS - TIMELINE ================= */}
<section className="py-20 bg-gradient-to-tr from-green-100 to-white">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <motion.h2
      initial={{ opacity: 0, y: -30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-semibold text-gray-800 mb-14"
    >
      How It <span className="text-green-600">Works</span>
    </motion.h2>

    <div className="relative max-w-3xl mx-auto">
      {/* Timeline Line */}
      {/* <div className="absolute left-1/2 -ml-0.5 top-0 h-full w-1 bg-green-300 rounded-md"></div> */}

      {[
        {
          title: "Wear Daily",
          desc: "Simply wear the posture strap under or over clothing for a natural fit.",
        },
        {
          title: "Align Spine",
          desc: "Gently supports correct spine alignment and reduces slouching.",
        },
        {
          title: "Pain Relief",
          desc: "Builds muscle memory and relieves neck & back pain over time.",
        },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`mb-16 flex items-center gap-6 ${
            index % 2 === 0 ? "flex-row" : "flex-row-reverse"
          }`}
        >
          {/* Step Badge */}
          <motion.div
            whileHover={{ scale: 1.15 }}
            className="bg-green-600 text-white w-14 h-14 flex items-center justify-center rounded-full text-xl font-bold shadow-md"
          >
            {index + 1}
          </motion.div>

          {/* Text */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white p-6 rounded-xl shadow-md text-left"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {item.title}
            </h3>
            <p className="text-gray-600 mt-2">{item.desc}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


    </main>
  )
}
