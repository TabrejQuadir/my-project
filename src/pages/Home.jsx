// pages/Home.js
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { FaLaptopCode, FaMobileAlt, FaChartLine, FaArrowRight, FaPlay, FaQuoteLeft } from "react-icons/fa";
import About from "../assets/About.jpg"

const Home = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen overflow-hidden animated-bg pt-16">
        {/* Animated particles background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 20 + 5}px`,
                height: `${Math.random() * 20 + 5}px`,
                background: i % 3 === 0
                  ? 'rgba(255, 140, 0, 0.3)'
                  : i % 3 === 1
                    ? 'rgba(236, 72, 153, 0.3)'
                    : 'rgba(14, 184, 166, 0.3)'
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, 15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        {/* Top-right glow */}
        <div className="absolute top-14 right-0 w-1/5 h-1/3 bg-gradient-to-tr from-transparent to-fuchsia-500/30 z-0 pointer-events-none blur"></div>

        {/* Bottom-left glow */}
        <div className="absolute bottom-0 left-0 w-1/5 h-1/3 bg-gradient-to-br from-transparent to-orange-500/30 z-0 pointer-events-none rounded-tr-2xl blur-2xl"></div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white w-4/5 max-w-3xl">

          <motion.h1
            className="text-5xl md:text-7xl font-bold leading-tight"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Empower Your
          </motion.h1>

          <motion.h1
            className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-orange-400 via-yellow-400 to-sky-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Digital Presence
          </motion.h1>

          <motion.h1
            className="text-4xl md:text-5xl font-semibold mt-2"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            with Web Development & Marketing
          </motion.h1>

          <motion.p
            className="mt-6 text-gray-200 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            We craft responsive websites and run powerful digital campaigns
            to help businesses grow, scale, and succeed online.
          </motion.p>

          {/* Email Box */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row justify-center gap-3"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your business email"
              className="px-6 py-4 w-full sm:w-80 rounded-full border border-gray-400 bg-black/30 backdrop-blur-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
            />
            <button onClick={scrollToAbout} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-bold rounded-full shadow-lg transition-all flex items-center gap-2 group cursor-pointer">
              Get Started
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-8 mt-16 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            {[
              { number: "200+", label: "Projects" },
              { number: "98%", label: "Satisfaction" },
              { number: "5+", label: "Years Experience" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-orange-400">{stat.number}</div>
                <div className="text-gray-300 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-28 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          onClick={scrollToAbout}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') scrollToAbout(); }}
        >
          <span className="text-sm text-gray-400 mb-2">Scroll down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div
              className="w-6 z-50 h-10 border-2 border-gray-400 rounded-full flex justify-center cursor-pointer"
              onClick={scrollToAbout}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') scrollToAbout(); }}
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-3 bg-gray-400 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-fuchsia-500/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-orange-500/20 blur-3xl rounded-full"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              About <span className="text-orange-500">Us</span>
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-gradient-to-r from-orange-500 to-fuchsia-500 mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Image */}
            <motion.div
              className="md:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img src={About} alt="About Us" className="rounded-2xl shadow-2xl border border-orange-500/20" />
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
              >
                <button className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-400 transition-all group">
                  <FaPlay className="text-white ml-1 group-hover:scale-110 transition-transform" />
                </button>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              className="md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold mb-4">We Are Creative & Innovative</h3>
              <p className="text-gray-300 mb-6">
                At <span className="text-orange-400 font-semibold">DigitalApex</span>, we combine cutting-edge technology
                with creative design to deliver exceptional digital experiences.
              </p>
              <p className="text-gray-300 mb-6">
                With years of expertise in <span className="text-orange-400">Web Development</span> and
                <span className="text-orange-400"> Digital Marketing</span>, we know how to create solutions that
                don't just look good—but also drive real business growth.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {['UI/UX Design', 'Web Development', 'SEO Optimization', 'Brand Strategy'].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('/about')}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-8 rounded-full font-bold hover:from-orange-400 hover:to-orange-500 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2 group cursor-pointer"
              >
                Learn More
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="bg-black py-20 text-white relative overflow-hidden">
        {/* Animated gradient blobs */}
        <div className="absolute top-10 left-20 w-40 h-40 bg-sky-500/20 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-fuchsia-500/20 blur-3xl rounded-full animate-pulse"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Our <span className="text-orange-500">Services</span>
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-gradient-to-r from-orange-500 to-fuchsia-500 mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
            <motion.p
              className="mt-4 text-gray-400 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              We offer a comprehensive suite of digital services to help your business thrive in the online world.
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
          >
            {[
              {
                icon: <FaLaptopCode size={40} />,
                title: "Web Development",
                desc: "We create responsive, fast, and scalable websites that help businesses thrive online.",
                features: ["Custom Websites", "E-commerce Solutions", "Web Applications"]
              },
              {
                icon: <FaMobileAlt size={40} />,
                title: "App Development",
                desc: "We build sleek mobile applications for iOS & Android with seamless user experience.",
                features: ["iOS & Android Apps", "Cross-Platform", "UI/UX Focused"]
              },
              {
                icon: <FaChartLine size={40} />,
                title: "Digital Marketing",
                desc: "We boost your online presence with tailored strategies and growth-focused campaigns.",
                features: ["SEO", "Social Media", "Content Marketing"]
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                className="bg-gradient-to-b from-gray-800 to-black p-8 rounded-2xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 group relative overflow-hidden"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="text-orange-400 mb-4 flex justify-center">
                    <div className="p-3 bg-orange-500/10 rounded-full group-hover:bg-orange-500/20 transition-colors">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-center">{service.title}</h3>
                  <p className="text-gray-300 mb-4 text-center">{service.desc}</p>

                  <ul className="mt-6 space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="mt-6 text-orange-400 text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all mx-auto">
                    Learn more
                    <FaArrowRight />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-fuchsia-500/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-orange-500/10 blur-3xl rounded-full"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Client <span className="text-orange-500">Testimonials</span>
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-gradient-to-r from-orange-500 to-fuchsia-500 mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
          >
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-orange-500/30 transition-all"
                variants={fadeInUp}
              >
                <FaQuoteLeft className="text-orange-400 text-2xl mb-4" />
                <p className="text-gray-300 mb-6">
                  "DigitalApex transformed our online presence completely. Our website traffic increased by 200% and conversion rates tripled within just 3 months!"
                </p>
                <div className="flex items-center gap-4">
                  <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlkLteWbYu8V1kIaG2yinLksjwkn69KwPDLac_LCOjPRDd2by0nos1Nt7rSdU104pffUA&usqp=CAU' className="w-12 h-12 rounded-full"></img>
                  <div>
                    <h4 className="font-bold">Sarah Johnson</h4>
                    <p className="text-sm text-gray-400">CEO, TechInnovate</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Find Us <span className="text-orange-500">Here</span>
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-gradient-to-r from-orange-500 to-fuchsia-500 mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
            <motion.p
              className="mt-4 text-gray-400 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Visit our office or get in touch with our team for a free consultation.
            </motion.p>
          </div>

          <motion.div
            className="rounded-2xl overflow-hidden shadow-2xl border border-orange-500/20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <iframe
              src="https://www.google.com/maps?q=Kolkata%2C%20West%20Bengal%2C%20India&z=12&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Company Location"
              className="brightness-100 contrast-125"
            ></iframe>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
          >
            {[
              { title: "Address", content: "Digital Avenue, Sector V, Kolkata" },
              { title: "Phone", content: "+91 9875637741" },
              { title: "Email", content: "hello@digitalapex.com" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-md p-6 rounded-2xl text-center border border-white/10 hover:border-orange-500/30 transition-all"
                variants={fadeInUp}
              >
                <h3 className="text-lg font-bold mb-2 text-orange-400">{item.title}</h3>
                <p className="text-gray-300">{item.content}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;