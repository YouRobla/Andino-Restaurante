
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-amber-50">
      <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4 tracking-wide">Restaurante Andino</h3>
            <p className="text-sm font-light leading-relaxed">
              Disfruta de la auténtica cocina andina en un ambiente acogedor. Nuestros ingredientes son frescos y de origen local.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4 tracking-wide">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-yellow-300 transition-colors">Inicio</Link></li>
              <li><Link to="/menu" className="hover:text-yellow-300 transition-colors">Menú</Link></li>
              <li><Link to="/reserva" className="hover:text-yellow-300 transition-colors">Reserva</Link></li>
              <li><Link to="/contacto" className="hover:text-yellow-300 transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4 tracking-wide">Síguenos</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-yellow-300 transition-colors"><Facebook size={24} /></a>
              <a href="#" className="hover:text-yellow-300 transition-colors"><Instagram size={24} /></a>
              <a href="#" className="hover:text-yellow-300 transition-colors"><Twitter size={24} /></a>
            </div>
            <p className="text-sm mt-4">
              123 Calle Principal, Ciudad <br />
              Tel: (123) 456-7890
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-4 border-t border-emerald-800 text-center text-xs font-light">
          <p>&copy; {new Date().getFullYear()} Restaurante Andino. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
