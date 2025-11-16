
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../services/supabase';
import { SearchIcon, NotificationIcon, ChevronDownIcon } from './Icons';

const Header: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Sets scrolled state to true if user scrolls more than 10px
      setIsScrolled(window.scrollY > 10);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const userInitial = user?.user_metadata?.first_name 
    ? user.user_metadata.first_name.charAt(0).toUpperCase() 
    : (user?.email ? user.email.charAt(0).toUpperCase() : '?');

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
        isScrolled 
        ? 'bg-creme-orante/80 backdrop-blur-md border-b border-dourado-suave/30 shadow-sm' 
        : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Side */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link to="/dashboard">
                <img 
                  src="https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/logo.svg" 
                  alt="Logo Devocional" 
                  className="h-12 w-auto"
                />
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="p-2 rounded-full text-cinza-rosario hover:bg-dourado-suave/30 transition-colors">
              <span className="sr-only">Buscar</span>
              <SearchIcon className="h-6 w-6" />
            </button>
            <button className="p-2 rounded-full text-cinza-rosario hover:bg-dourado-suave/30 transition-colors">
              <span className="sr-only">Notificações</span>
              <NotificationIcon className="h-6 w-6" />
            </button>
            
            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-dourado-suave/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-bordo-icone text-creme-orante flex items-center justify-center font-bold text-lg">
                  {userInitial}
                </div>
                <span className="hidden lg:inline font-semibold text-sm text-cinza-rosario">
                    {user?.user_metadata?.first_name || user?.email?.split('@')[0]}
                </span>
                <ChevronDownIcon className={`h-5 w-5 text-cinza-rosario transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white/80 backdrop-blur-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-fadeIn">
                  <Link 
                    to="/account" 
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-cinza-rosario hover:bg-dourado-suave/30"
                  >
                    Minha Conta
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-cinza-rosario hover:bg-dourado-suave/30"
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
