
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../services/supabase';
import AnimatedPage from '../components/AnimatedPage';
import Header from '../components/Header';

const Account: React.FC = () => {
  const { user } = useAuth();
  
  // State for user info
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  // State for password change
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // General state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    // Pre-fill user data if available from metadata
    if (user?.user_metadata) {
      setFirstName(user.user_metadata.first_name || '');
      setLastName(user.user_metadata.last_name || '');
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // --- Update Password Logic (if a new password is provided) ---
    if (newPassword) {
      if (newPassword.length < 8) {
        setError('A nova senha deve ter no mínimo 8 caracteres.');
        setLoading(false);
        return;
      }
      if (newPassword !== confirmPassword) {
        setError('As novas senhas não correspondem.');
        setLoading(false);
        return;
      }
      const { error: passwordError } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (passwordError) {
        setError(`Erro ao alterar senha: ${passwordError.message}`);
        setLoading(false);
        return;
      }
    }

    // --- Update User Metadata Logic ---
    const { error: profileError } = await supabase.auth.updateUser({
      data: { 
        first_name: firstName,
        last_name: lastName 
      }
    });

    setLoading(false);

    if (profileError) {
      setError(`Erro ao atualizar perfil: ${profileError.message}`);
    } else {
      setSuccess('Perfil atualizado com sucesso!');
      // Clear password fields after successful update
      setNewPassword('');
      setConfirmPassword('');
    }
  };
  
  return (
    <AnimatedPage>
      <Header />
      <div className="min-h-screen bg-creme-orante text-cinza-rosario font-sans pt-28 pb-12">
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h1 className="font-title text-4xl text-bordo-icone">Minha Conta</h1>
            <p className="font-subtitle text-lg text-dourado-suave">Gerencie suas informações e segurança.</p>
          </div>

          <div className="bg-white/50 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-lg border border-white/30">
            <form onSubmit={handleUpdateProfile} className="space-y-8">
              {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg text-sm">{error}</p>}
              {success && <p className="text-green-700 bg-green-100 p-3 rounded-lg text-sm">{success}</p>}

              {/* Personal Information Section */}
              <section className="space-y-4">
                <h2 className="font-subtitle text-xl text-bordo-icone border-b border-dourado-suave/50 pb-2">Informações Pessoais</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-cinza-rosario mb-1">
                      Nome
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white/50 border border-dourado-suave rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-bordo-icone focus:border-bordo-icone sm:text-sm"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-cinza-rosario mb-1">
                      Sobrenome
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white/50 border border-dourado-suave rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-bordo-icone focus:border-bordo-icone sm:text-sm"
                      placeholder="Seu sobrenome"
                    />
                  </div>
                </div>
              </section>

              {/* Password Management Section */}
              <section className="space-y-4">
                <h2 className="font-subtitle text-xl text-bordo-icone border-b border-dourado-suave/50 pb-2">Alterar Senha</h2>
                 <div>
                    <label htmlFor="newPassword"  className="block text-sm font-medium text-cinza-rosario mb-1">
                      Nova Senha
                    </label>
                    <input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white/50 border border-dourado-suave rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-bordo-icone focus:border-bordo-icone sm:text-sm"
                      placeholder="Deixe em branco para não alterar"
                    />
                     <p className="mt-2 text-xs text-cinza-rosario/80">A nova senha deve ter no mínimo 8 caracteres.</p>
                  </div>
                  <div>
                    <label htmlFor="confirmPassword"  className="block text-sm font-medium text-cinza-rosario mb-1">
                      Confirmar Nova Senha
                    </label>
                    <input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white/50 border border-dourado-suave rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-bordo-icone focus:border-bordo-icone sm:text-sm"
                      placeholder="Repita a nova senha"
                    />
                  </div>
              </section>

              {/* Action Buttons */}
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto flex justify-center py-3 px-8 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-bordo-icone hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bordo-icone transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Salvando...' : 'Salvar Alterações'}
                </button>
              </div>

            </form>
          </div>
        </main>
      </div>
    </AnimatedPage>
  );
};

export default Account;
