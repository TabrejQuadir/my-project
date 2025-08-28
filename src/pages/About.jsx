// pages/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const team = [
  {
    name: "John Smith",
    role: "CEO & Founder",
    desc: "John has over 15 years of experience in the tech industry.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlkLteWbYu8V1kIaG2yinLksjwkn69KwPDLac_LCOjPRDd2by0nos1Nt7rSdU104pffUA&usqp=CAU",
  },
  {
    name: "Sarah Johnson",
    role: "Lead Developer",
    desc: "Sarah specializes in frontend technologies and UX design.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRraNw77HXpuBSnWdF339uqCzUJosgUcrqSRgC6-EogpIp97iFUC1Wx5DAav892iPgilqg&usqp=CAU",
  },
  {
    name: "Michael Brown",
    role: "Marketing Director",
    desc: "Michael drives our digital marketing strategies and campaigns.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVGHVWKyxak6lqBBOYxuMeoojgoroIr3cOGTWeiZZjYrHqhyHU0yxGoF2FMAaujMQyn8Y&usqp=CAU",
  },
];

const stats = [
  { value: "150+", label: "Projects Completed" },
  { value: "95%", label: "Client Retention" },
  { value: "40+", label: "Team Members" },
  { value: "12", label: "Awards Won" },
];

const About = () => {

  const navigate = useNavigate()

  return (
    <div className="pt-12 min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-orange-500/5 to-transparent -translate-y-1/2"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              About Us
            </motion.h1>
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
              We're a team of passionate creators, developers, and strategists dedicated to building the future of digital experiences.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 pt-10 relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl opacity-20 blur-lg"></div>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1742&q=80"
                  alt="Our Team"
                  className="rounded-2xl shadow-2xl relative w-full h-auto"
                />
              </div>
            </motion.div>

            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">Our Story</h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                Founded in 2023, DigitalApex has been at the forefront of digital innovation. We started with a simple mission: to help businesses thrive in the digital age through cutting-edge solutions.
              </p>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                Over the years, we've grown into a team of passionate professionals dedicated to delivering exceptional results for our clients. Our approach combines creativity, technical expertise, and strategic thinking.
              </p>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                We believe in building long-term relationships with our clients and becoming their trusted partners in growth.
              </p>
              <motion.button
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 cursor-not-allowed"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-orange-500/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500 mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-b from-orange-500/5 to-transparent -translate-y-1/2"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Core Values
            </motion.h2>
            <motion.div
              className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.div>
            <motion.p
              className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              These principles guide everything we do and define who we are as a company
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Excellence Card */}
            <motion.div
              className="group relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-orange-500/30 transition-all duration-500 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-orange-500/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white text-2xl shadow-lg shadow-orange-500/20">
                  <span>🌟</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Excellence</h3>
                <p className="text-gray-300 leading-relaxed">
                  We strive for excellence in everything we do, delivering the highest quality solutions that exceed our clients' expectations.
                </p>
                <div className="mt-6 pt-4 border-t border-gray-700/50 group-hover:border-orange-500/30 transition-colors duration-500">
                  <div className="flex items-center text-sm text-gray-400">
                    <span className="mr-2">•</span>
                    Quality-focused approach
                  </div>
                  <div className="flex items-center text-sm text-gray-400 mt-2">
                    <span className="mr-2">•</span>
                    Attention to detail
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Collaboration Card */}
            <motion.div
              className="group relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-blue-500/30 transition-all duration-500 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-2xl shadow-lg shadow-blue-500/20">
                  <span>🤝</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Collaboration</h3>
                <p className="text-gray-300 leading-relaxed">
                  We believe in the power of collaboration, working closely with our clients as partners to achieve their most ambitious goals.
                </p>
                <div className="mt-6 pt-4 border-t border-gray-700/50 group-hover:border-blue-500/30 transition-colors duration-500">
                  <div className="flex items-center text-sm text-gray-400">
                    <span className="mr-2">•</span>
                    Transparent communication
                  </div>
                  <div className="flex items-center text-sm text-gray-400 mt-2">
                    <span className="mr-2">•</span>
                    Partnership mindset
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Innovation Card */}
            <motion.div
              className="group relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-purple-500/30 transition-all duration-500 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white text-2xl shadow-lg shadow-purple-500/20">
                  <span>💡</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Innovation</h3>
                <p className="text-gray-300 leading-relaxed">
                  We embrace innovation, constantly exploring new technologies and creative approaches to solve complex problems.
                </p>
                <div className="mt-6 pt-4 border-t border-gray-700/50 group-hover:border-purple-500/30 transition-colors duration-500">
                  <div className="flex items-center text-sm text-gray-400">
                    <span className="mr-2">•</span>
                    Future-forward thinking
                  </div>
                  <div className="flex items-center text-sm text-gray-400 mt-2">
                    <span className="mr-2">•</span>
                    Continuous learning
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -z-10 top-1/4 left-10 w-4 h-4 bg-orange-500 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute -z-10 bottom-1/3 right-16 w-6 h-6 bg-blue-500 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute -z-10 top-1/3 right-1/4 w-3 h-3 bg-purple-500 rounded-full opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Meet Our Team
            </motion.h2>
            <motion.div
              className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.div>
            <motion.p
              className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              The talented individuals behind our success
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-orange-500/30 transition-all duration-500 overflow-hidden text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative mb-6">
                  <div className="absolute -inset-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-500"></div>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-40 h-40 object-cover rounded-full mx-auto border-4 border-gray-700 group-hover:border-orange-500/60 transition-colors duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-orange-400 font-medium mb-3">{member.role}</p>
                <p className="text-gray-300 mb-4">{member.desc}</p>

                {/* Social Icons */}
                <div className="flex justify-center gap-4 text-gray-400">
                  <motion.a
                    href="#"
                    className="hover:text-orange-400 transition-colors"
                    whileHover={{ y: -3 }}
                  >
                    <FaLinkedin size={20} />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="hover:text-orange-400 transition-colors"
                    whileHover={{ y: -3 }}
                  >
                    <FaTwitter size={20} />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="hover:text-orange-400 transition-colors"
                    whileHover={{ y: -3 }}
                  >
                    <FaGithub size={20} />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-12 border border-gray-700">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to transform your digital presence?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Let's work together to create something amazing for your business.
            </p>
            <motion.button
              onClick={() => navigate('/contact')}
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 mx-auto cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;