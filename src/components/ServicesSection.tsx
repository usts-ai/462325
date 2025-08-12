import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Livraison Rapide',
    description: 'Livraison en 24/48h sur toute la France métropolitaine. Suivez votre commande en temps réel.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Service Client Expert',
    description: 'Notre équipe de spécialistes auto est disponible 6j/7 pour répondre à vos questions techniques.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Garantie Satisfait ou Remboursé',
    description: 'Retour gratuit sous 30 jours si la pièce ne correspond pas à vos attentes.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Compatibilité Garantie',
    description: 'Notre système de recherche par immatriculation ou modèle garantit la compatibilité des pièces.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
      </svg>
    ),
  },
];

const ServiceCard: React.FC<{ service: any; index: number }> = ({ service, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300"
    >
      <motion.div
        whileHover={{ rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } }}
        className="text-[#C62828] mb-6"
      >
        {service.icon}
      </motion.div>
      <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
      <p className="text-gray-600">{service.description}</p>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#C62828] font-semibold text-lg">Ce Que Nous Proposons</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Nos Services Premium</h2>
            <div className="w-24 h-1 bg-[#C62828] mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-600">
              Nous nous engageons à offrir une expérience d'achat exceptionnelle avec des services 
              de qualité pour tous nos clients.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 bg-[#0D0D0D] rounded-2xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 flex flex-col justify-center"
            >
              <h3 className="text-[#C62828] text-2xl font-bold mb-4">Service d'Assistance Premium</h3>
              <h4 className="text-white text-3xl md:text-4xl font-bold mb-6">
                Besoin d'aide pour trouver la bonne pièce ?
              </h4>
              <p className="text-gray-300 mb-8">
                Notre équipe de spécialistes peut vous aider à identifier exactement la pièce dont vous avez besoin. 
                Contactez-nous par téléphone ou par email pour une assistance personnalisée.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#C62828] text-white text-center py-3 px-6 rounded-md font-bold hover:bg-[#B71C1C] transition-colors duration-300"
                  href="#contact"
                >
                  Contactez-nous
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white text-center py-3 px-6 rounded-md font-bold hover:bg-white hover:text-black transition-colors duration-300"
                  href="tel:+33123456789"
                >
                  01 23 45 67 89
                </motion.a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="h-full min-h-[300px] md:min-h-[400px] bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.pexels.com/photos/3822850/pexels-photo-3822850.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)',
              }}
            ></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
