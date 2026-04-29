import React from 'react';
import { Home, Ruler, Hammer, PaintBucket, Truck, LineChart } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Building Construction',
      description: 'End-to-end residential and commercial building construction with modern techniques and top-quality materials.',
      icon: <Home className="h-10 w-10" />
    },
    {
      title: 'Structural Design',
      description: 'Expert structural analysis and design ensuring safety, stability, and longevity of your structures.',
      icon: <Ruler className="h-10 w-10" />
    },
    {
      title: 'Civil Contracting',
      description: 'Professional civil contracting services managing your project from conception to completion.',
      icon: <Hammer className="h-10 w-10" />
    },
    {
      title: 'Renovation & Remodeling',
      description: 'Complete remodeling and renovation services to breathe new life into existing structures and commercial spaces.',
      icon: <PaintBucket className="h-10 w-10" />
    },
    {
      title: 'Infrastructure Works',
      description: 'Large scale infrastructure projects including roadwork, drainage systems, and public facilities.',
      icon: <Truck className="h-10 w-10" />
    },
    {
      title: 'Project Consultancy',
      description: 'Strategic planning, precise cost estimation, and detailed feasibility studies for civil engineering projects.',
      icon: <LineChart className="h-10 w-10" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="py-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive civil engineering and construction solutions tailored to meet your specific project requirements.
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto mt-8 rounded"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="text-primary-600 mb-8 bg-primary-50 inline-block p-5 rounded-2xl group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default Services;
