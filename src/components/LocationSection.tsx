import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const LocationSection: React.FC = () => {
  const LOCATION_MAP_URL = "https://www.google.com/maps/embed?pb=!4v1765386800805!6m8!1m7!1sWuKmbLUgzSw5UL-KNp9tJA!2m2!1d-28.49930126934715!2d-65.80208162577821!3f227.5280817998741!4f-9.37852711861784!5f0.7820865974627469";

  return (
    <div id="location" className="bg-white py-0 flex flex-col md:flex-row">
      
      {/* Text Info */}
      <div className="w-full md:w-1/3 bg-alta-dark text-white p-12 flex flex-col justify-center relative z-10 border-r-4 border-alta-red">
        <h2 className="text-4xl md:text-5xl font-display text-alta-orange mb-8 uppercase">
          Dónde Estamos
        </h2>
        
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-neutral-800 p-3 rounded text-alta-red">
                <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl uppercase mb-1">Dirección</h3>
              <p className="text-gray-400">31 Ángel Segura<br/>San Fernando del Valle de Catamarca, Catamarca</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-neutral-800 p-3 rounded text-alta-red">
                <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl uppercase mb-1">Horarios</h3>
              <p className="text-gray-400">Lun - Lun: 20:00 - 02:00<br/><span className="text-alta-orange text-sm"></span></p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-neutral-800 p-3 rounded text-alta-red">
                <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl uppercase mb-1">Contacto</h3>
              <p className="text-gray-400">Reservas: +54 3834 21-7758</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="w-full md:w-2/3 h-[400px] md:h-auto min-h-[500px] bg-neutral-200">
        <iframe 
            src={LOCATION_MAP_URL}
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) contrast(1.2)' }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Alta Burger Location"
            className="hover:filter-none transition-all duration-500"
        ></iframe>
      </div>
    </div>
  );
};

export default LocationSection;