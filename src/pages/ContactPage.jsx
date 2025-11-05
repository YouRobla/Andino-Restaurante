
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="bg-amber-50 py-12 md:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-emerald-900 tracking-tight">Contáctanos</h1>
          <p className="mt-4 text-lg text-emerald-800">
            Estamos aquí para servirte.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start">
              <MapPin className="h-8 w-8 text-yellow-500 mt-1" />
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-emerald-900">Dirección</h3>
                <p className="text-gray-600">123 Calle Principal, Ciudad</p>
              </div>
            </div>
            <div className="flex items-start">
              <Phone className="h-8 w-8 text-yellow-500 mt-1" />
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-emerald-900">Teléfono</h3>
                <p className="text-gray-600">(123) 456-7890</p>
              </div>
            </div>
            <div className="flex items-start">
              <Mail className="h-8 w-8 text-yellow-500 mt-1" />
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-emerald-900">Correo Electrónico</h3>
                <p className="text-gray-600">contacto@andino.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-emerald-900 mb-6">Envíanos un Mensaje</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <input type="text" className="w-full mt-1 p-2 border rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Correo</label>
                <input type="email" className="w-full mt-1 p-2 border rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Mensaje</label>
                <textarea rows="4" className="w-full mt-1 p-2 border rounded-md"></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-800 text-white font-semibold py-2 rounded-md hover:bg-emerald-700"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
