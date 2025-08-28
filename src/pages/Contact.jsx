// pages/Contact.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className=" min-h-screen bg-black text-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-b from-orange-500/30 to-transparent -translate-y-1/2"></div>
      <div className="absolute top-6 right-0 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl  "></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Get In Touch
          </h1>
          <motion.div
            className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          ></motion.div>
          <motion.p
            className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Have questions or want to discuss a project? We'd love to hear from you.
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Form */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 shadow-xl">
              <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                Send us a Message
              </h2>

              <motion.form
                onSubmit={handleSubmit}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div className="mb-6" variants={itemVariants}>
                  <label htmlFor="name" className="block text-gray-300 mb-3 font-medium">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-700/50 text-white placeholder-gray-400 transition-all"
                    placeholder="Your name"
                    required
                  />
                </motion.div>

                <motion.div className="mb-6" variants={itemVariants}>
                  <label htmlFor="email" className="block text-gray-300 mb-3 font-medium">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-700/50 text-white placeholder-gray-400 transition-all"
                    placeholder="your.email@example.com"
                    required
                  />
                </motion.div>

                <motion.div className="mb-6" variants={itemVariants}>
                  <label htmlFor="subject" className="block text-gray-300 mb-3 font-medium">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-700/50 text-white placeholder-gray-400 transition-all"
                    placeholder="What is this regarding?"
                    required
                  />
                </motion.div>

                <motion.div className="mb-8" variants={itemVariants}>
                  <label htmlFor="message" className="block text-gray-300 mb-3 font-medium">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-5 py-3 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-700/50 text-white placeholder-gray-400 transition-all"
                    placeholder="Tell us about your project or inquiry..."
                    required
                  ></textarea>
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full group relative flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white py-4 px-6 rounded-xl font-bold hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 disabled:opacity-70 cursor-pointer"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variants={itemVariants}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FaPaperPlane className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
              </motion.form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 shadow-xl h-full">
              <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                Contact Information
              </h2>

              <motion.div
                className="space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div className="flex items-start" variants={itemVariants}>
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-3 rounded-lg mr-5 shadow-lg shadow-orange-500/20">
                    <FaMapMarkerAlt className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">Address</h3>
                    <p className="text-gray-300">Digital Street, Sector V, Kolkata, West Bengal</p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start" variants={itemVariants}>
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-lg mr-5 shadow-lg shadow-blue-500/20">
                    <FaPhone className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">Phone</h3>
                    <p className="text-gray-300">9875637741</p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start" variants={itemVariants}>
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-lg mr-5 shadow-lg shadow-purple-500/20">
                    <FaEnvelope className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">Email</h3>
                    <p className="text-gray-300">info@digitalapex.com</p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start" variants={itemVariants}>
                  <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-lg mr-5 shadow-lg shadow-green-500/20">
                    <FaClock className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">Business Hours</h3>
                    <p className="text-gray-300">Monday - Friday: 9AM - 5PM</p>
                    <p className="text-gray-300">Saturday: 10AM - 2PM</p>
                    <p className="text-gray-300">Sunday: Closed</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Social Media Links */}
              <motion.div
                className="mt-12 pt-8 border-t border-gray-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="font-bold mb-5 text-lg">Follow Us</h3>
                <div className="flex gap-4">
                  <motion.a
                    href="#"
                    className="bg-gray-700 p-3 rounded-lg hover:bg-orange-500 transition-colors group"
                    whileHover={{ y: -5 }}
                  >
                    <FaLinkedin className="text-xl text-gray-300 group-hover:text-white" />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="bg-gray-700 p-3 rounded-lg hover:bg-blue-400 transition-colors group"
                    whileHover={{ y: -5 }}
                  >
                    <FaTwitter className="text-xl text-gray-300 group-hover:text-white" />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="bg-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors group"
                    whileHover={{ y: -5 }}
                  >
                    <FaGithub className="text-xl text-gray-300 group-hover:text-white" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          className="mt-20 bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <section className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Find Us Here</h2>
                <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
                <iframe
                   src="https://www.google.com/maps?q=Kolkata%2C%20West%20Bengal%2C%20India&z=12&output=embed"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Company Location"
                  className="brightness-100 contrast-125 "
                ></iframe>
              </div>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;