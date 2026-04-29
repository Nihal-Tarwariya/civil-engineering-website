import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Skyline Commercial Complex',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'A 15-story modern commercial complex featuring sustainable design and state-of-the-art facilities.'
    },
    {
      id: 2,
      title: 'Emerald Luxury Villas',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Premium residential villa project with contemporary architecture and premium finishing.'
    },
    {
      id: 3,
      title: 'City Center Mall Renovation',
      category: 'Renovation',
      image: 'https://images.unsplash.com/photo-1582063289852-62e3ba2747f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Complete structural overhaul and modernization of a major city retail hub.'
    },
    {
      id: 4,
      title: 'Tech Park Infrastructure',
      category: 'Infrastructure',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Development of internal roads, drainage, and utilities for a 50-acre technology park.'
    },
    {
      id: 5,
      title: 'Grand Hotel & Suites',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Turnkey construction of a 5-star hotel featuring intricate structural designs.'
    },
    {
      id: 6,
      title: 'Riverfront Bridge',
      category: 'Civil',
      image: 'https://images.unsplash.com/photo-1545572695-789c1407474c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Design and construction of a pedestrian bridge enhancing city connectivity.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore a selection of our completed projects that showcase our unwavering commitment to engineering excellence and quality construction.
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto mt-8 rounded"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id} 
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="h-72 overflow-hidden relative">
                <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8 bg-white flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">{project.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed flex-grow">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default Projects;
