import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Dashboard: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { name: 'Vue d\'ensemble', icon: '📊' },
    { name: 'Investissements', icon: '💰' },
    { name: 'KYC/AML', icon: '🛡️' },
    { name: 'Transactions', icon: '💳' }
  ];

  const portfolioData = [
    { name: 'Actions', value: 45, color: 'from-blue-500 to-blue-600' },
    { name: 'Obligations', value: 30, color: 'from-green-500 to-green-600' },
    { name: 'Immobilier', value: 15, color: 'from-purple-500 to-purple-600' },
    { name: 'Liquidités', value: 10, color: 'from-orange-500 to-orange-600' }
  ];

  const transactions = [
    { id: 1, type: 'Achat', asset: 'Actions Tech', amount: '+2,500€', status: 'Validé', time: '14:30' },
    { id: 2, type: 'Vente', asset: 'Obligations Gov', amount: '-1,200€', status: 'En cours', time: '12:15' },
    { id: 3, type: 'Dividende', asset: 'REIT Europe', amount: '+345€', status: 'Validé', time: '09:45' }
  ];

  const kycSteps = [
    { step: 'Identité', status: 'completed', progress: 100 },
    { step: 'Adresse', status: 'completed', progress: 100 },
    { step: 'Revenus', status: 'completed', progress: 100 },
    { step: 'Documents', status: 'pending', progress: 60 }
  ];

  return (
    <section id="investment" className="py-20 lg:py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 relative overflow-hidden">
      {/* Arrière-plan animé */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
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

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Tableau de Bord
            <span className="block bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Intelligent
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Gérez vos investissements avec notre interface intuitive et nos outils d'analyse avancés
          </p>
        </motion.div>

        {/* Navigation des onglets */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.name}
              onClick={() => setActiveTab(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-3 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === index
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-xl'
                  : 'bg-white/10 backdrop-blur-sm text-gray-300 hover:bg-white/20'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="hidden sm:block">{tab.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Contenu du dashboard */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 lg:p-8 border border-white/20"
        >
          {activeTab === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Portfolio répartition */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Répartition du Portfolio</h3>
                <div className="space-y-4">
                  {portfolioData.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${item.value}%` } : {}}
                      transition={{ duration: 1.5, delay: index * 0.2 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between text-white">
                        <span className="font-medium">{item.name}</span>
                        <span className="font-bold">{item.value}%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${item.value}%` } : {}}
                          transition={{ duration: 1.5, delay: index * 0.2 }}
                          className={`h-full bg-gradient-to-r ${item.color} rounded-full relative`}
                        >
                          <motion.div
                            animate={{ x: [0, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute right-0 top-0 w-2 h-full bg-white/50 rounded-full"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Métriques clés */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Performance</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Valeur totale', value: '125,450€', change: '+8.2%' },
                    { label: 'Gain mensuel', value: '+2,340€', change: '+12.5%' },
                    { label: 'Rendement annuel', value: '9.8%', change: '+2.1%' }
                  ].map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="bg-white/10 rounded-2xl p-4 border border-white/20"
                    >
                      <div className="text-gray-300 text-sm">{metric.label}</div>
                      <div className="text-white text-2xl font-bold">{metric.value}</div>
                      <div className="text-green-400 text-sm font-medium">{metric.change}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 1 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white">Mes Investissements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Tech Growth Fund', value: '45,230€', perf: '+15.2%', color: 'from-blue-500 to-purple-500' },
                  { name: 'European Bonds', value: '32,100€', perf: '+4.8%', color: 'from-green-500 to-teal-500' },
                  { name: 'Real Estate REIT', value: '18,750€', perf: '+7.3%', color: 'from-orange-500 to-red-500' }
                ].map((investment, index) => (
                  <motion.div
                    key={investment.name}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/10 rounded-2xl p-6 border border-white/20"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${investment.color} rounded-xl mb-4`} />
                    <h4 className="text-white font-bold text-lg mb-2">{investment.name}</h4>
                    <div className="text-2xl font-bold text-white mb-1">{investment.value}</div>
                    <div className="text-green-400 font-medium">{investment.perf}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white">Statut KYC/AML</h3>
              <div className="space-y-6">
                {kycSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-white/10 rounded-2xl border border-white/20"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.status === 'completed' ? 'bg-green-500' : 'bg-orange-500'
                    }`}>
                      {step.status === 'completed' ? '✓' : '⏳'}
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium mb-2">{step.step}</div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${step.progress}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                        />
                      </div>
                    </div>
                    <div className="text-white font-bold">{step.progress}%</div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 3 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white">Transactions Récentes</h3>
              <div className="space-y-4">
                {transactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/20"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        transaction.type === 'Achat' ? 'bg-green-500/20 text-green-400' :
                        transaction.type === 'Vente' ? 'bg-red-500/20 text-red-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {transaction.type === 'Achat' ? '↗️' : transaction.type === 'Vente' ? '↘️' : '💰'}
                      </div>
                      <div>
                        <div className="text-white font-medium">{transaction.asset}</div>
                        <div className="text-gray-400 text-sm">{transaction.time}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${
                        transaction.amount.includes('+') ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {transaction.amount}
                      </div>
                      <div className={`text-sm px-2 py-1 rounded-full ${
                        transaction.status === 'Validé' ? 'bg-green-500/20 text-green-400' :
                        'bg-orange-500/20 text-orange-400'
                      }`}>
                        {transaction.status}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;
