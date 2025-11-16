import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Module } from '../types';

interface ModuleCardProps {
  module: Module;
  isAcquired: boolean;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, isAcquired }) => {
  const cardVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 30px -5px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  const handleBuyClick = () => {
    // User can implement their checkout logic here
    alert(`Redirecionando para a compra do módulo: "${module.title}"`);
  };

  const isChallengeModule = module.id === 1;
  const isMysteriesModule = module.id === 3;
  const isAudioGuideModule = module.id === 4;
  const isNovenaModule = module.id === 5;

  const hasBackgroundImage = isAcquired && (isChallengeModule || isMysteriesModule || isAudioGuideModule || isNovenaModule);

  const getBackgroundImage = () => {
    switch (module.id) {
      case 1:
        return 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/21-Dias.png';
      case 3:
        return 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/O-poder-dos-misterios.png';
      case 4:
        return 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/21-Dias-de-Oracao-2.png';
      case 5:
        return 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel.png';
      default:
        return '';
    }
  };

  const cardStyle = hasBackgroundImage ? {
    backgroundImage: `url('${getBackgroundImage()}')`
  } : {};

  const cardClasses = `relative rounded-2xl p-6 transition-all duration-300 overflow-hidden w-60 h-80 flex-shrink-0 ${
    isAcquired
      ? (hasBackgroundImage ? 'bg-cover bg-center text-white' : 'bg-white/60 border border-white/30')
      : 'bg-gray-200/50 border border-gray-300/50'
  }`;

  const shouldHideContent = isChallengeModule || isMysteriesModule || isAudioGuideModule || isNovenaModule;

  const CardContent = (
    <motion.div
      variants={cardVariants}
      whileHover={isAcquired ? "hover" : ""}
      className={cardClasses}
      style={cardStyle}
    >
      {hasBackgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-black/10 rounded-2xl"></div>
      )}
      <div className={`relative flex flex-col h-full transition-all duration-500 ${!isAcquired ? 'opacity-30' : ''}`}>
        
        {/* Conditionally render content: hide for certain modules */}
        {!shouldHideContent && (
            <>
                <div className={`flex-shrink-0 mb-4 ${isChallengeModule && isAcquired ? 'text-white/90' : 'text-dourado-suave'}`}>
                {module.icon}
                </div>
                <div className="flex-grow">
                <h3 className={`font-subtitle text-lg font-medium mb-2 ${isChallengeModule && isAcquired ? 'text-white' : 'text-bordo-icone'}`}>{module.title}</h3>
                <p className={`text-sm leading-relaxed ${isChallengeModule && isAcquired ? 'text-white/80' : 'text-cinza-rosario'}`}>{module.description}</p>
                </div>
            </>
        )}
      </div>

      {!isAcquired && (
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
                <button 
                  onClick={handleBuyClick}
                  className="bg-bordo-icone text-white font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition-all"
                >
                  {/* User can customize this CTA */}
                  Adquirir Módulo
                </button>
            </div>
        </div>
      )}
    </motion.div>
  );

  // If the module is acquired, wrap it in a Link to make it clickable
  return isAcquired ? (
    <Link to={`/module/${module.id}`} className="block focus:outline-none focus:ring-2 focus:ring-bordo-icone rounded-2xl">
        {CardContent}
    </Link>
  ) : (
    CardContent
  );
};

export default ModuleCard;