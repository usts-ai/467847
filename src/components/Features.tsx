import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Features: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      title: "Vérification KYC/AML Avancée",
      description: "Module sur mesure pour la collecte sécurisée des données particuliers et entreprises, conforme aux normes réglementaires internationales.",
      icon: "🛡️",
      color: "from-blue-600 to-indigo-600",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Validation automatique", "Conformité 99.9%", "Interface intuitive", "Support 24/7"]
    },
    {
      title: "Paiements Olkypay Intégrés",
      description: "Tunnel de souscription avec intégration API Olkypay, gestion des redirections et callbacks pour une expérience fluide.",
      icon: "💳",
      color: "from-green-600 to-emerald-600",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Paiements sécurisés", "Transactions rapides", "Multi-devises", "Historique complet"]
    },
    {
      title: "Espace Membre Sécurisé",
      description: "Dashboard personnalisé pour la gestion de portefeuille, suivi des investissements et demandes de rachat de parts.",
      icon: "👤",
      color: "from-purple-600 to-pink-600",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Tableau de bord", "Gestion portfolio", "Analyses temps réel", "Notifications push"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1 }
  };

  return (
    <section id="kyc" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-blue-100/50 to-green-100/50 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full blur-3xl"
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <motion.h2 
            className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Solutions
            <span className="block bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Technologiques Avancées
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Découvrez nos modules développés sur mesure pour une expérience d'investissement 
            sécurisée, conforme et innovante.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12 lg:space-y-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}
            >
              <div className="flex-1 space-y-6">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} text-white text-4xl shadow-xl`}
                >
                  {feature.icon}
                </motion.div>
                
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  {feature.title}
                </h3>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {feature.benefits.map((benefit) => (
                    <motion.div
                      key={benefit}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="flex items-center space-x-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100"
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color}`} />
                      <span className="text-gray-700 font-medium text-sm">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 bg-gradient-to-r ${feature.color} text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  En savoir plus
                </motion.button>
              </div>

              <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                className="flex-1 relative"
              >
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-96 object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-20`} />
                  
                  {/* Overlay avec stats */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`text-2xl font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                          {index === 0 ? '99.9%' : index === 1 ? '< 3s' : '24/7'}
                        </div>
                        <div className="text-sm text-gray-600">
                          {index === 0 ? 'Conformité' : index === 1 ? 'Traitement' : 'Support'}
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className={`w-8 h-8 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-white text-sm font-bold`}
                      >
                        ✓
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating elements */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl shadow-xl flex items-center justify-center text-white text-2xl`}
                >
                  {feature.icon}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
