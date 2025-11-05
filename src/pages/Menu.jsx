
import { menuData } from '../data/menu';

const Menu = () => {
  return (
    <div className="bg-amber-50 py-12 md:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-emerald-900 tracking-tight">Nuestro Menú</h1>
          <p className="mt-4 text-lg text-emerald-800">
            Ingredientes frescos, sabores auténticos.
          </p>
        </div>

        {menuData.map((category, index) => (
          <div key={index} className="mb-12">
            <h2 className="text-3xl font-semibold text-yellow-600 border-b-2 border-yellow-200 pb-2 mb-8">
              {category.category}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
                >
                  <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-emerald-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-2">{item.description}</p>
                    <p className="text-lg font-semibold text-emerald-800 mt-4">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Menu;
