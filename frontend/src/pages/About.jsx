import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About PC Civil Engineering</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Dedicated to excellence in civil contracting, structural design, and construction since our inception. We build structures that endure.
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto mt-8 rounded"></div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24"
        >
          <motion.div variants={fadeIn} className="relative">
            <div className="absolute inset-0 bg-primary-600 rounded-2xl transform translate-x-4 translate-y-4 opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Construction site" 
              className="rounded-2xl shadow-xl relative z-10 w-full h-[500px] object-cover"
            />
          </motion.div>
          <motion.div variants={fadeIn}>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission & Values</h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              At PC Civil Engineering, our mission is to deliver high-quality construction and engineering services that exceed our clients' expectations. We build with integrity, safety, and innovation.
            </p>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              We believe in sustainable practices, transparent communication, and maintaining the highest standards of safety on every project site. From planning to execution, we are your trusted partners.
            </p>
            <ul className="space-y-4">
              {[
                'Uncompromising Safety Standards',
                'Commitment to Premium Quality',
                'Transparent Communication & Timelines',
                'Sustainable & Modern Building Practices'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-gray-800 font-medium bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mr-4 shadow-sm"></div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* CEO Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary-50 rounded-3xl p-8 md:p-16 shadow-inner border border-primary-100 relative overflow-hidden"
        >
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-200 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 items-center relative z-10">
            <div className="w-56 h-56 rounded-full overflow-hidden shrink-0 border-8 border-white shadow-xl bg-gray-100 flex items-center justify-center">
              <img 
                src="/ceo.jpg" 
                alt="Pratham Chouhan - CEO" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/ceo.png"; // Fallback to png if jpg doesn't exist
                }}
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Message from the CEO</h2>
              <h3 className="text-xl text-primary-600 mb-8 font-semibold tracking-wide uppercase">Pratham Chouhan</h3>
              <blockquote className="text-2xl font-light italic text-gray-700 border-l-4 border-primary-500 pl-8 mb-6 leading-relaxed">
                "Our goal is not just to construct buildings, but to engineer solutions that stand the test of time. We take immense pride in our workmanship and the profound trust our clients place in us. Your vision is our blueprint."
              </blockquote>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default About;
