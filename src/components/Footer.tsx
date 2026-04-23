import React from 'react';
import { Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Branding */}
        <div className="text-center md:text-left">
          <h3 className="font-display text-2xl text-white">
            ALTA <span className="text-alta-orange">BURGER</span>
          </h3>
          <p className="text-gray-500 text-sm mt-2">
            &copy; {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </div>

        {/* Redes */}
        <div className="flex gap-6">
          <a
            href="https://www.instagram.com/altaburgercta/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-neutral-900 rounded-full hover:bg-alta-red hover:text-white transition-all text-gray-400"
            aria-label="Instagram Alta Burger"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
