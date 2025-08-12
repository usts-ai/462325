import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Pierre Durand',
    position: 'Mécanicien professionnel',
    image: 'https://images.pexels.com/photos/1181391/pexels-photo-1181391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    testimonial: "Je commande régulièrement des pièces chez AutoParts pour mon garage. Le rapport qualité-prix est excellent et la livraison toujours rapide. Le service client est également très réactif en cas de question technique.",
  },
  {
    id: 2,
    name: 'Sophie Martin',
    position: 'Passionnée d\'automobile',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    testimonial: "Je restaure moi-même ma voiture de collection et AutoParts est une véritable mine d'or pour trouver des pièces spécifiques. Je recommande vivement ce site à tous les passionnés qui cherchent des pièces de qualité.",
  },
  {
    id: 3,
    name: 'Thomas Bernard',
    position: 'Propriétaire de flotte automobile',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    testimonial: "Gérer l'entretien d'une flotte de 20 véhicules n'est pas une mince affaire, mais AutoParts me facilite grandement la tâche. Les prix compétitifs et la fiabilité des pièces en font un partenaire idéal pour mon entreprise.",
  },
];

const ContactSection: React.FC = () => {
  const formRef = useRef(null);
  const testimonialRef = useRef(null);
  const isFormInView = useInView(formRef, { once: true });
  const isTestimonialInView = useInView(testimonialRef, { once: true });

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C62828] font-semibold text-lg">Contactez-nous</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Besoin d'aide ?</h2>
            <div className="w-24 h-1 bg-[#C62828] mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-600">
              Notre équipe est à votre disposition pour répondre à toutes vos questions techniques 
              ou vous accompagner dans votre achat.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Formulaire de contact */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: -50 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-xl shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6">Envoyez-nous un message</h3>
            <form>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">Nom</label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent"
                    placeholder="Votre email"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-gray-700 mb-2">Sujet</label>
                <motion.select
                  whileFocus={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  id="subject"
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent"
                >
                  <option value="" disabled selected>Sélectionnez un sujet</option>
                  <option value="question">Question technique</option>
                  <option value="order">Suivi de commande</option>
                  <option value="return">Retour / Garantie</option>
                  <option value="other">Autre demande</option>
                </motion.select>
              </div>
              
              <div className="mb-8">
                <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent"
                  placeholder="Votre message..."
                ></motion.textarea>
              </div>
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#C62828] text-white py-3 px-6 rounded-md font-bold hover:bg-[#B71C1C] transition-colors duration-300"
              >
                Envoyer
              </motion.button>
            </form>
          </motion.div>
          
          {/* Informations de contact et témoignages */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#0D0D0D] p-8 rounded-xl shadow-lg text-white mb-12"
            >
              <h3 className="text-2xl font-bold mb-6">Nous contacter</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="text-[#C62828] mt-1 mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Téléphone</p>
                    <p className="text-gray-300">01 23 45 67 89</p>
                    <p className="text-gray-400 text-sm mt-1">Lun-Ven: 9h-18h | Sam: 9h-12h</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-[#C62828] mt-1 mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Email</p>
                    <p className="text-gray-300">contact@autoparts.fr</p>
                    <p className="text-gray-400 text-sm mt-1">Nous répondons sous 24h</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-[#C62828] mt-1 mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Adresse</p>
                    <p className="text-gray-300">123 Avenue des Pièces Auto</p>
                    <p className="text-gray-300">75001 Paris, France</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Témoignages */}
            <motion.div
              ref={testimonialRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isTestimonialInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6">Ce que disent nos clients</h3>
              
              <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-lg shadow-md"
                  >
                    <div className="flex items-center mb-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4" 
                      />
                      <div>
                        <h4 className="font-bold">{testimonial.name}</h4>
                        <p className="text-gray-600 text-sm">{testimonial.position}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 italic">"{testimonial.testimonial}"</p>
                    <div className="flex mt-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
