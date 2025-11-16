import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import AnimatedPage from '../components/AnimatedPage';
import { Module } from '../types';
import ModuleCard from '../components/ModuleCard';
import { moduleIcons } from '../data/modules';
import Header from '../components/Header';
import { supabase } from '../services/supabase';


const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [acquiredModules, setAcquiredModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllModules = async () => {
      if (!user) return;
      setLoading(true);

      // Fetch all available modules from the public 'modules' table.
      const { data: allModulesData, error: modulesError } = await supabase
        .from('modules')
        .select('*')
        .order('id', { ascending: true });
        
      if (modulesError) {
        console.error("Error fetching modules:", modulesError);
        setLoading(false);
        return;
      }
      
      // Merge database data with static icon components and grant access to all.
      const allModulesWithIcons: Module[] = allModulesData.map(module => ({
          ...module,
          description: module.description || '', // Ensure description is not null
          icon: moduleIcons[module.id] || null, // Add the icon from our local map
      }));
      
      // Grant access to all modules by setting them directly.
      setAcquiredModules(allModulesWithIcons);
      setLoading(false);
    };

    if (user) {
        fetchAllModules();
    }
  }, [user]);

  return (
    <AnimatedPage>
      <Header />
      <div className="min-h-screen bg-creme-orante text-cinza-rosario font-sans">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
          
          <div className="mb-12">
            <h1 className="font-title text-4xl text-bordo-icone">Painel Principal</h1>
            <p className="font-subtitle text-lg text-dourado-suave">
              {/* User can customize this greeting */}
              Olá, {user?.user_metadata?.first_name || user?.email?.split('@')[0] || 'membro'}! Bem-vindo(a) de volta.
            </p>
          </div>
        
          {loading ? (
            <div className="flex justify-center items-center h-64">
                <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-bordo-icone"></div>
            </div>
          ) : (
            <div className="space-y-12">
              <section>
                <h2 className="font-subtitle text-2xl text-bordo-icone mb-4">Seus conteúdos</h2>
                <div className="flex overflow-x-auto space-x-6 pb-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                  {acquiredModules.length > 0 ? (
                    acquiredModules.map((module) => (
                      <ModuleCard 
                        key={module.id} 
                        module={module} 
                        isAcquired={true}
                      />
                    ))
                  ) : (
                    <div className="bg-white/30 rounded-lg p-6 text-center w-full">
                        <p className="text-cinza-rosario/80">Nenhum módulo encontrado.</p>
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </AnimatedPage>
  );
};

export default Dashboard;