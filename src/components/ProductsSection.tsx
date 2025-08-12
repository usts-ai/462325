import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Kit de Freins Performance',
    category: 'Système de freinage',
    price: 199.99,
    rating: 4.8,
    image: 'https://images.pexels.com/photos/12995437/pexels-photo-12995437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Kit complet de freinage haute performance pour une meilleure réactivité et une distance de freinage réduite.',
  },
  {
    id: 2,
    name: 'Huile Moteur Synthétique',
    category: 'Fluides',
    price: 49.99,
    rating: 4.9,
    image: 'https://images.pexels.com/photos/5544064/pexels-photo-5544064.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Huile moteur 100% synthétique de qualité premium pour une protection optimale et des performances accrues.',
  },
  {
    id: 3,
    name: 'Amortisseurs Sport Réglables',
    category: 'Suspension',
    price: 349.99,
    rating: 4.7,
    image: 'https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Amortisseurs réglables pour une tenue de route améliorée et un confort de conduite personnalisé.',
  },
  {
    id: 4,
    name: 'Filtre à Air Hautes Performances',
    category: 'Filtration',
    price: 39.99,
    rating: 4.6,
    image: 'https://images.pexels.com/photos/11191307/pexels-photo-11191307.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Filtre à air sport lavable offrant un meilleur flux d\'air pour des performances moteur optimales.',
  },
  {
    id: 5,
    name: 'Batterie Haute Capacité',
    category: 'Électricité',
    price: 129.99,
    rating: 4.8,
    image: 'https://images.pexels.com/photos/2078763/pexels-photo-2078763.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Batterie longue durée avec démarrage à froid amélioré et résistance accrue aux vibrations.',
  },
  {
    id: 6,
    name: 'Jantes Aluminium 18"',
    category: 'Roues',
    price: 799.99,
    rating: 4.9,
    image: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Jantes en aluminium léger avec design moderne et finition premium pour sublimer votre véhicule.',
  }
];

const ProductCard: React.FC<{ product: any; index: number }> = ({ product, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="bg-white rounded-lg shadow-xl overflow-hidden"
    >
      <div className="h-64 overflow-hidden relative group">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[#C62828] text-white py-2 px-4 rounded-md"
          >
            Voir détails
          </motion.button>
        </div>
        <div className="absolute top-2 right-2 bg-[#C62828] text-white text-sm font-bold py-1 px-2 rounded">
          Populaire
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
          <span className="text-lg font-bold text-[#C62828]">{product.price.toFixed(2)} €</span>
        </div>
        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
        <p className="text-gray-700 mb-4">{product.description}</p>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-300'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-sm text-gray-600 ml-1">{product.rating}/5</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white py-2 px-4 rounded-md text-sm hover:bg-gray-800 transition-colors duration-300"
          >
            Ajouter au panier
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const ProductsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  return (
    <section id="produits" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#C62828] font-semibold text-lg">Notre Sélection</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Produits Populaires</h2>
            <div className="w-24 h-1 bg-[#C62828] mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-600">
              Découvrez notre sélection de pièces automobiles de haute qualité, sélectionnées pour 
              leur fiabilité et leurs performances exceptionnelles.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#C62828] text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-[#B71C1C] transition-colors duration-300"
          >
            Voir tous nos produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
