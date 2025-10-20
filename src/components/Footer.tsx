import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: "Solutions",
      links: [
        { name: "KYC/AML", href: "#kyc" },
        { name: "Paiements Olkypay", href: "#payments" },
        { name: "Espace Membre", href: "#dashboard" },
        { name: "API Documentation", href: "#api" }
      ]
    },
    {
      title: "Investissement",
      links: [
        { name: "Actions", href: "#stocks" },
        { name: "Obligations", href: "#bonds" },
        { name: "Immobilier", href: "#realestate" },
        { name: "Portefeuille", href: "#portfolio" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Centre d'aide", href: "#help" },
        { name: "Documentation", href: "#docs" },
        { name: "Contact", href: "#contact" },
        { name: "Status", href: "#status" }
      ]
    },
    {
      title: "Entreprise",
      links: [
        { name: "À propos", href: "#about" },
        { name: "Carrières", href: "#careers" },
        { name: "Presse", href: "#press" },
        { name: "Partenaires", href: "#partners" }
      ]
    }
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: "💼", color: "from-blue-600 to-blue-700" },
    { name: "Twitter", icon: "🐦", color: "from-blue-400 to-blue-500" },
    { name: "Facebook", icon: "📘", color: "from-blue-700 to-blue-800" },
    { name: "YouTube", icon: "📺", color: "from-red-600 to-red-700" }
  ];

  const stats = [
    { value: "500M€", label: "Actifs gérés" },
    { value: "15K+", label: "Clients" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Support" }
  ];

  return (
    <footer id="contact" className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 text-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Statistiques en haut */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-b border-white/10 py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contenu principal du footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Logo et description */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">IC</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">InvestCoop</h3>
                  <p className="text-gray-400">Coopérative d'Investissement</p>
                </div>
              </motion.div>

              <p className="text-gray-300 leading-relaxed text-lg">
                Plateforme d'investissement sécurisée avec modules KYC/AML avancés 
                et intégration Olkypay pour une expérience utilisateur exceptionnelle.
              </p>

              {/* Réseaux sociaux */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-14 h-14 bg-gradient-to-br ${social.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg hover:shadow-xl transition-all duration-300`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>

              {/* Badge de sécurité */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold"
                >
                  🔒
                </motion.div>
                <div>
                  <div className="font-semibold">Sécurisé SSL</div>
                  <div className="text-sm text-gray-400">Chiffrement 256-bit</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Liens du footer */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {footerSections.map((section, sectionIndex) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <h4 className="text-lg font-bold text-white">{section.title}</h4>
                  <div className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: linkIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ x: 5, color: "#60A5FA" }}
                        className="block text-gray-400 hover:text-blue-400 transition-all duration-300 cursor-pointer"
                      >
                        {link.name}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-white/10 py-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-600/20 to-green-600/20 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                  Restez informé de nos dernières innovations
                </h3>
                <p className="text-gray-300 mb-8 text-lg">
                  Recevez nos mises à jour sur les nouvelles fonctionnalités, analyses de marché et conseils d'investissement.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
                  <input
                    type="email"
                    placeholder="Votre adresse e-mail"
                    className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    S'abonner
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-white/10 py-8"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
              <div className="text-gray-400 text-center lg:text-left">
                © 2024 InvestCoop. Tous droits réservés. | 
                <motion.a 
                  href="#" 
                  whileHover={{ color: "#60A5FA" }}
                  className="hover:text-blue-400 transition-colors duration-300 ml-2"
                >
                  Mentions légales
                </motion.a> | 
                <motion.a 
                  href="#" 
                  whileHover={{ color: "#60A5FA" }}
                  className="hover:text-blue-400 transition-colors duration-300 ml-2"
                >
                  Confidentialité
                </motion.a>
              </div>
              <div className="flex items-center space-x-6 text-gray-400">
                <span>Régulé par l'AMF</span>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-green-500 rounded-full"
                />
                <span>Système opérationnel</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
