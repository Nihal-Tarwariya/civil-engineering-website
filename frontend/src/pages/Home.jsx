import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building, Ruler, Users, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Home = () => {
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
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
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section 
        className="relative h-screen min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")' }}
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-gray-900/75"></div>
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center text-white px-4 pt-16"
        >
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-md">
            Building the Future <br/>
            <span className="text-primary-500">With Excellence</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-gray-200 font-light drop-shadow">
            Professional civil engineering, construction, and structural design services across India.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-md transition-all duration-300 text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1">
              Start a Project <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/projects" className="bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-8 rounded-md transition-all duration-300 text-lg shadow-lg">
              View Portfolio
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce"
        >
          <span className="text-white/70 text-sm tracking-widest uppercase mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary-600 text-white" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-primary-500/50">
            {[
              { label: 'Years Experience', value: 15 },
              { label: 'Projects Completed', value: 120 },
              { label: 'Happy Clients', value: 85 },
              { label: 'Awards Won', value: 12 }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-4xl md:text-5xl font-bold mb-2">
                  {statsInView ? stat.value : '0'}
                  <span className="text-primary-300">+</span>
                </span>
                <span className="text-sm md:text-base font-medium text-primary-100 uppercase tracking-wide">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose PC Civil Engineering?</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded"></div>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: <Building className="h-8 w-8" />, title: 'Quality Construction', desc: 'We deliver top-tier commercial and residential buildings with uncompromising quality standards and durable materials.' },
              { icon: <Ruler className="h-8 w-8" />, title: 'Precision Design', desc: 'Our structural designs are optimized for safety, longevity, and architectural aesthetics, backed by engineering rigor.' },
              { icon: <Users className="h-8 w-8" />, title: 'Expert Team', desc: 'Led by Pratham Chouhan, our team of seasoned professionals ensures your project is executed flawlessly on time.' }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="bg-primary-100 p-5 rounded-2xl mb-6 text-primary-600 shadow-inner">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden bg-gray-900 text-white">
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            From initial consultation to final delivery, we guarantee transparency, structural integrity, and architectural excellence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto bg-primary-600 text-white font-bold py-4 px-10 rounded-md hover:bg-primary-700 transition-colors text-lg shadow-lg hover:shadow-primary-600/30 flex items-center justify-center gap-2">
              Request a Free Quote <ArrowRight className="h-5 w-5" />
            </Link>
            <div className="flex items-center gap-2 text-gray-400 mt-4 sm:mt-0">
              <CheckCircle className="h-5 w-5 text-primary-500" />
              <span>No obligation consultation</span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
