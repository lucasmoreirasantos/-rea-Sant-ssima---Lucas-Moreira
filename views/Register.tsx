
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import AuthLayout from '../components/AuthLayout';
import AnimatedPage from '../components/AnimatedPage';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess('Cadastro realizado com sucesso! Por favor, verifique seu e-mail para confirmar sua conta.');
    }

    setLoading(false);
  };

  return (
    <AnimatedPage>
      <AuthLayout title="Crie sua conta">
        <form onSubmit={handleRegister} className="space-y-6">
          {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg text-sm">{error}</p>}
          {success && <p className="text-green-700 bg-green-100 p-3 rounded-lg text-sm">{success}</p>}
          {!success && (
            <>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-cinza-rosario">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 bg-white/50 border border-dourado-suave rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-bordo-icone focus:border-bordo-icone sm:text-sm"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label htmlFor="password"  className="block text-sm font-medium text-cinza-rosario">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 bg-white/50 border border-dourado-suave rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-bordo-icone focus:border-bordo-icone sm:text-sm"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-bordo-icone hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bordo-icone transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Criando...' : 'Criar conta'}
                </button>
              </div>
            </>
          )}
        </form>
        <p className="mt-6 text-center text-sm">
          Já tem uma conta?{' '}
          <Link to="/login" className="font-semibold text-bordo-icone hover:text-opacity-80 transition">
            Faça login
          </Link>
        </p>
      </AuthLayout>
    </AnimatedPage>
  );
};

export default Register;
