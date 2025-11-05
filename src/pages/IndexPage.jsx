
import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Calendar } from 'lucide-react';

const IndexPage = () => {
  return (
    <div className="bg-amber-50 text-emerald-950">

      {/* Hero Section */}
      <section className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-banner.jpg')" }}>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Sabor Auténtico de los Andes</h1>
            <p className="mt-4 text-lg md:text-xl font-light">Una experiencia culinaria que te transportará a las montañas.</p>
            <Link
              to="/menu"
              className="mt-8 inline-block bg-yellow-400 text-emerald-950 font-semibold px-8 py-3 rounded-md hover:bg-yellow-300 transition-transform transform hover:scale-105"
            >
              Ver Menú <ArrowRight className="inline-block ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-emerald-900 mb-4">Bienvenidos a Andino</h2>
            <p className="mb-4 leading-relaxed">
              En Restaurante Andino, fusionamos recetas tradicionales con un toque moderno. Cada plato cuenta una historia, utilizando ingredientes frescos y de origen local para ofrecerte una experiencia inolvidable.
            </p>
            <p className="leading-relaxed">
              Nuestro ambiente está diseñado para ser tan acogedor como nuestros platos. Perfecto para una cena romántica, una reunión familiar o una celebración especial.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img src="/images/about-us.jpg" alt="Interior del restaurante" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="bg-emerald-50 py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-emerald-900 mb-2">Platos Destacados</h2>
          <p className="text-lg mb-12">Una probada de nuestras especialidades.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Featured Item 1 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Utensils className="mx-auto text-yellow-500 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Lomo Saltado</h3>
              <p className="text-sm font-light">Trozos de carne flambeados con vegetales frescos, servido con papas y arroz.</p>
            </div>
            {/* Featured Item 2 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Utensils className="mx-auto text-yellow-500 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Ceviche Clásico</h3>
              <p className="text-sm font-light">Pescado fresco marinado en jugo de limón, ají y cilantro, con camote y choclo.</p>
            </div>
            {/* Featured Item 3 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Utensils className="mx-auto text-yellow-500 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Aji de Gallina</h3>
              <p className="text-sm font-light">Cremoso ají de gallina con un toque picante, aceitunas y huevo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calendar className="mx-auto text-emerald-800 mb-4" size={48} />
          <h2 className="text-3xl font-bold text-emerald-900 mb-4">Haz tu Reserva</h2>
          <p className="mb-8 max-w-2xl mx-auto">
            Asegura tu lugar en nuestra mesa. El proceso de reserva es rápido y fácil.
          </p>
          <Link
            to="/reserva"
            className="inline-block bg-emerald-800 text-white font-semibold px-8 py-3 rounded-md hover:bg-emerald-700 transition-transform transform hover:scale-105"
          >
            Reservar Ahora
          </Link>
        </div>
      </section>

    </div>
  );
};

export default IndexPage;
