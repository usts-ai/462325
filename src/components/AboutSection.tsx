import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AboutSection: React.FC = () => {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true });
  const isStatsInView = useInView(statsRef, { once: true });

  const stats = [
    { value: 100000, label: 'Pièces disponibles', suffix: '+' },
    { value: 50000, label: 'Clients satisfaits', suffix: '+' },
    { value: 98, label: 'Taux de satisfaction', suffix: '%' },
    { value: 24, label: 'Livraison en heures', suffix: 'h' },
  ];

  // Animation pour le compteur
  const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
    return (
      <motion.span
        initial={{ opacity: 0 }}
        animate={isStatsInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1 }}
      >
        {value.toLocaleString('fr-FR')}
        {suffix}
      </motion.span>
    );
  };

  return (
    <section id="a-propos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#C62828] font-semibold text-lg">À Propos de Nous</span>
            <h2 className="text-4xl font-bold mt-2 mb-6">Une Expertise Automobile à Votre Service</h2>
            <div className="w-20 h-1 bg-[#C62828] mb-8"></div>
            <p className="text-gray-700 mb-6">
              Depuis plus de 10 ans, AutoParts s'est imposé comme le leader de la vente en ligne de pièces 
              et accessoires automobiles de qualité. Notre mission est simple : vous proposer un large choix 
              de produits adaptés à votre véhicule, au meilleur prix et avec un service irréprochable.
            </p>
            <p className="text-gray-700 mb-8">
              Notre équipe de passionnés d'automobile sélectionne rigoureusement chaque produit pour garantir 
              une qualité et une fiabilité optimales. Que vous soyez un particulier ou un professionnel, 
              nous avons les pièces qu'il vous faut pour entretenir, réparer ou améliorer votre véhicule.
            </p>
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#C62828] text-white py-3 px-6 rounded-md font-bold hover:bg-[#B71C1C] transition-colors duration-300"
              >
                En savoir plus
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-black text-black py-3 px-6 rounded-md font-bold hover:bg-black hover:text-white transition-colors duration-300"
              >
                Notre histoire
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src="https://images.pexels.com/photos/6794801/pexels-photo-6794801.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Atelier mécanique"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
            <div 
              className="absolute top-0 left-0 w-full h-full bg-[#C62828] rounded-lg transform translate-x-6 translate-y-6 -z-10"
            ></div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-12 -left-12 bg-white p-6 rounded-lg shadow-xl max-w-xs"
            >
              <h3 className="text-lg font-bold mb-2">Une équipe d'experts</h3>
              <p className="text-gray-700">
                Notre équipe de techniciens certifiés est disponible pour vous conseiller sur le choix des 
                pièces adaptées à votre véhicule.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Statistiques */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-32"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-[#C62828] mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-700 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Partenaires */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">Nos Partenaires de Confiance</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nous travaillons avec les plus grandes marques pour vous garantir des pièces de qualité et des prix compétitifs.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[1, 2, 3, 4, 5].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0.6 }}
                whileHover={{ opacity: 1, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <div className="h-16 w-auto bg-gray-300 rounded-md flex items-center justify-center px-6">
                  <span className="font-bold text-gray-600">LOGO {index + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
