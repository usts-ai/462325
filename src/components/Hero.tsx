import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();
  
  useEffect(() => {
    if (isInView) {
      mainControls.start('visible');
    }
  }, [isInView, mainControls]);

  return (
    <div 
      ref={ref}
      className="min-h-screen relative flex flex-col justify-center items-center bg-black"
    >
      {/* Background with parallax effect */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          style={{
            width: '100%',
            height: '100%',
            backgroundImage: 'url(https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
          className="absolute inset-0"
        >
        </motion.div>
        <div className="absolute inset-0 bg-black bg-opacity-60 z-10"></div>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 }
            }}
            initial="hidden"
            animate={mainControls}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span 
              className="inline-block text-[#C62828] font-bold text-xl md:text-2xl mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              La Référence des Pièces Auto en Ligne
            </motion.span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="block"
              >
                Des Pièces de Qualité
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="block mt-2"
              >
                Pour Tous les Véhicules
              </motion.span>
            </h1>
            <motion.p 
              className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
            >
              Plus de 100 000 pièces et accessoires automobiles disponibles pour toutes les marques 
              avec une livraison rapide et un service client exceptionnel.
            </motion.p>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <motion.a
              href="#produits"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#C62828] text-white font-bold py-4 px-8 rounded-md text-lg hover:bg-[#B71C1C] transition-colors duration-300"
            >
              Découvrir nos produits
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-md text-lg hover:bg-white hover:text-black transition-colors duration-300"
            >
              Nos services
            </motion.a>
          </motion.div>

          <motion.div
            className="absolute bottom-10 left-0 right-0 flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              y: [0, 10, 0]
            }}
            transition={{ 
              duration: 1.5, 
              delay: 2.5,
              y: {
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop'
              }
            }}
          >
            <a href="#produits" aria-label="Défiler vers le bas">
              <svg 
                className="w-10 h-10 text-white" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
