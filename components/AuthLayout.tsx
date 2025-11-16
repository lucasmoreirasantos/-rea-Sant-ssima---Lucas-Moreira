import React, { ReactNode } from 'react';

const AuthLayout: React.FC<{ children: ReactNode; title: string }> = ({ children, title }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-creme-orante p-4 font-sans text-cinza-rosario">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
           <img 
             src="https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/logo.svg" 
             alt="Logo Devocional" 
             className="w-48 mx-auto mb-4"
           />
          <p className="font-subtitle text-xl text-dourado-suave mt-2">{title}</p>
        </div>
        <div className="bg-white/50 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/30 animate-fadeIn">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
