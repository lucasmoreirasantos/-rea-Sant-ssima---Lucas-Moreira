
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import AuthLayout from '../components/AuthLayout';
import AnimatedPage from '../components/AnimatedPage';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handlePasswordReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/#/',
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess('Link de recuperação enviado! Por favor, verifique seu e-mail.');
    }

    setLoading(false);
  };

  return (
    <AnimatedPage>
      <AuthLayout title="Recuperar senha">
        <form onSubmit={handlePasswordReset} className="space-y-6">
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
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-bordo-icone hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bordo-icone transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Enviando...' : 'Enviar link de recuperação'}
                </button>
              </div>
            </>
          )}
        </form>
        <p className="mt-6 text-center text-sm">
          Lembrou sua senha?{' '}
          <Link to="/login" className="font-semibold text-bordo-icone hover:text-opacity-80 transition">
            Faça login
          </Link>
        </p>
      </AuthLayout>
    </AnimatedPage>
  );
};

export default ForgotPassword;
