
import React from 'react';

const CoursePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gray-50 text-center">
        <div className="container mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-indigo-700 font-bold">El Primer Paso: Autoconocimiento y Amor Propio</h1>
          <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">Un curso diseñado para sentar las bases de una vida más consciente, plena y feliz, comenzando desde tu interior.</p>
        </div>
      </section>

      {/* Course Detail Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Video Placeholder */}
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <i className="fas fa-play-circle text-6xl"></i>
                <p className="mt-2 font-bold">Video de la Primera Lección</p>
              </div>
            </div>
            {/* Right: Content */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-800">¿Qué aprenderás?</h2>
              <p className="mt-4 mb-6 text-lg">Este curso intensivo de 8 sesiones te guiará a través de un viaje de autodescubrimiento. Aprenderás a identificar tus valores, a sanar heridas pasadas y a construir una relación sólida y amorosa contigo misma.</p>
              
              <h3 className="font-bold text-xl text-emerald-600 mb-4">Estructura del Curso:</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start"><i className="fas fa-check-circle text-amber-500 mt-1 mr-3"></i><span><strong>Sesión 1-2:</strong> Fundamentos del Autoconocimiento.</span></li>
                <li className="flex items-start"><i className="fas fa-check-circle text-amber-500 mt-1 mr-3"></i><span><strong>Sesión 3-4:</strong> Navegando tus Emociones.</span></li>
                <li className="flex items-start"><i className="fas fa-check-circle text-amber-500 mt-1 mr-3"></i><span><strong>Sesión 5-6:</strong> El Poder del Amor Propio.</span></li>
                <li className="flex items-start"><i className="fas fa-check-circle text-amber-500 mt-1 mr-3"></i><span><strong>Sesión 7-8:</strong> Creando tu Futuro con Intención.</span></li>
              </ul>

              <h3 className="font-bold text-xl text-emerald-600 mb-4">Beneficios Clave:</h3>
              <ul className="space-y-2">
                <li className="flex items-center"><i className="fas fa-check text-amber-500 mr-3"></i><span>Mayor claridad mental y paz interior.</span></li>
                <li className="flex items-center"><i className="fas fa-check text-amber-500 mr-3"></i><span>Relaciones más sanas y significativas.</span></li>
                <li className="flex items-center"><i className="fas fa-check text-amber-500 mr-3"></i><span>Aumento de la confianza y la autoestima.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing and Purchase Section */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="font-serif text-4xl md:text-5xl text-indigo-700 font-bold mb-8">Inversión en tu Felicidad</h2>
          <div className="bg-white p-10 border border-gray-200">
            <p className="text-5xl font-bold text-gray-800">$199 USD</p>
            <p className="text-gray-600 mt-2">Acceso de por vida a las 8 sesiones, materiales descargables y comunidad privada.</p>
            <button className="mt-8 w-full bg-amber-500 text-gray-900 font-bold py-4 px-10 text-lg uppercase tracking-wider hover:bg-amber-600 transition-colors duration-300">
              Comprar Ahora
            </button>
            <p className="mt-4 text-xs text-gray-500">Placeholder: Al hacer clic, se iniciaría el proceso de e-commerce con una pasarela de pago segura y el envío automático de los accesos al curso.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CoursePage;
