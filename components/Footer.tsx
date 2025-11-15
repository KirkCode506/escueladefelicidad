
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FDFBF7] border-t border-gray-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Logo & Description */}
          <div>
            <h3 className="text-xl font-serif font-bold text-indigo-700 mb-2">Escuela de la Felicidad</h3>
            <p className="text-sm">Nuestra misión es generar una comunidad de gente feliz, brindando herramientas basadas en la ciencia para una vida plena y consciente.</p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Navegación</h4>
            <ul className="space-y-1 text-sm">
              <li><Link to="/" className="hover:text-amber-500">Inicio</Link></li>
              <li><Link to="/curso" className="hover:text-amber-500">Curso</Link></li>
              <li><Link to="/comunidad" className="hover:text-amber-500">Comunidad</Link></li>
              <li><Link to="/contacto" className="hover:text-amber-500">Contacto</Link></li>
              <li><a href="#" className="hover:text-amber-500">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-amber-500">Política de Privacidad</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Síguenos</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="TikTok" className="text-gray-700 hover:text-amber-500 text-2xl"><i className="fab fa-tiktok"></i></a>
              <a href="#" aria-label="YouTube" className="text-gray-700 hover:text-amber-500 text-2xl"><i className="fab fa-youtube"></i></a>
              <a href="#" aria-label="Instagram" className="text-gray-700 hover:text-amber-500 text-2xl"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        
        <div className="text-center text-sm text-gray-500 mt-12 border-t border-gray-200 pt-6">
          <p>&copy; {new Date().getFullYear()} Escuela de la Felicidad. Todos los derechos reservados.</p>
          <p className="mt-2 text-xs italic">Aviso Legal Placeholder: Este sitio está en construcción. Los términos, condiciones y políticas de privacidad se implementarán antes del lanzamiento oficial para gestionar el riesgo legal.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
