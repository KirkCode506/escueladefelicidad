
import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `transition-colors duration-300 ${isActive ? 'text-amber-500' : 'text-gray-700 hover:text-amber-500'}`;

  return (
    <header className="sticky top-0 z-50 bg-[#FDFBF7]/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-serif font-bold text-indigo-700">
          Escuela de la Felicidad
        </NavLink>
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={navLinkClasses}>Inicio</NavLink>
          <NavLink to="/curso" className={navLinkClasses}>Curso</NavLink>
          <NavLink to="/comunidad" className={navLinkClasses}>Comunidad</NavLink>
          <NavLink to="/contacto" className={navLinkClasses}>Contacto</NavLink>
          <button className="px-4 py-2 text-indigo-700 border border-indigo-700 hover:bg-indigo-700 hover:text-white transition-colors duration-300">
            Mi Cuenta
          </button>
        </nav>
        <div className="md:hidden">
          {/* Mobile menu button can be added here */}
          <i className="fas fa-bars text-2xl text-gray-700"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
