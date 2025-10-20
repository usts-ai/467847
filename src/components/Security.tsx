import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Security: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const securityFeatures = [
    {
      title: "Chiffrement de bout en bout",
      description: "Toutes vos données sont protégées par un chiffrement AES-256",
      icon: "🔐",
      stats: "256-bit"
    },
    {
      title: "Authentification 2FA",
      description: "Double authentification pour une sécurité maximale",
      icon: "🛡️",
      stats: "99.9%"
    },
    {
      title: "Conformité RGPD",
      description: "Respect total des réglementations européennes",
      icon: "⚖️",
      stats: "100%"
    },
    {
      title: "Surveillance 24/7",
      description: "Monitoring continu de toutes les transactions",
      icon: "👁️",
      stats: "24/7"
    }
  ];

  const certifications = [
    { name: "ISO 27001", logo: "🏆", color: "from-blue-500 to-indigo-500" },
    { name: "PCI DSS", logo: "💳", color: "from-green-500 to-emerald-500" },
    { name: "RGPD", logo: "🇪🇺", color: "from-purple-500 to-pink-500" },
    { name: "AMF", logo: "🏛️", color: "from-orange-500 to-red-500" }
  ];

  return (
    <section id="security" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-green-50/50" />
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-64 h-64 border border-blue-200/30 rounded-full"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 left-20 w-48 h-48 border border-green-200/30 rounded-full"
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
            Sécurité
            <span className="block bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              de Niveau Bancaire
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Vos investissements sont protégés par les plus hauts standards de sécurité 
            et de conformité réglementaire.
          </motion.p>
        </motion.div>

        {/* Fonctionnalités de sécurité */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 text-center relative overflow-hidden"
            >
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-green-50/50 opacity-0 hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-6xl mb-6"
                >
                  {feature.icon}
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl text-white font-bold text-lg"
                >
                  {feature.stats}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section centrale avec image et certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Sécurité bancaire"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-green-900/50" />
              
              {/* Indicateurs de sécurité flottants */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Sécurisé</div>
                    <div className="text-sm text-gray-600">SSL 256-bit</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    🛡️
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Conforme</div>
                    <div className="text-sm text-gray-600">RGPD & AMF</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Certifications & Conformité
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Notre plateforme respecte les plus hauts standards de sécurité et de conformité 
                réglementaire du secteur financier européen.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`bg-gradient-to-br ${cert.color} rounded-2xl p-6 text-white text-center shadow-xl`}
                >
                  <div className="text-3xl mb-3">{cert.logo}</div>
                  <div className="font-bold text-lg">{cert.name}</div>
                  <div className="text-sm opacity-90">Certifié</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 border border-blue-200"
            >
              <div className="flex items-center space-x-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center text-white text-xl"
                >
                  🔒
                </motion.div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">Audit de Sécurité</div>
                  <div className="text-gray-600">Dernière vérification : Aujourd'hui</div>
                </div>
                <div className="ml-auto">
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-6">
            Prêt à investir en toute sécurité ?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez plus de 15,000 investisseurs qui nous font confiance
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-gray-900 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Security;
