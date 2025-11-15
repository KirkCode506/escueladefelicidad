
import React from 'react';
import { Link } from 'react-router-dom';

const pillars = [
  { icon: 'fa-heart-pulse', title: 'Bienestar Físico' },
  { icon: 'fa-brain', title: 'Bienestar Emocional' },
  { icon: 'fa-leaf', title: 'Bienestar Espiritual' },
  { icon: 'fa-briefcase', title: 'Bienestar Profesional' },
  { icon: 'fa-users', title: 'Bienestar Social' },
  { icon: 'fa-lightbulb', title: 'Bienestar Intelectual' },
  { icon: 'fa-piggy-bank', title: 'Bienestar Financiero' },
  { icon: 'fa-earth-americas', title: 'Bienestar Ambiental' },
];

const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center text-center text-white bg-cover bg-center"
        style={{backgroundImage: "url('https://source.unsplash.com/random/1920x1080/?calm,nature,smile')"}}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 p-6">
          <p className="text-lg md:text-xl tracking-widest text-amber-300">LA CIENCIA DEL BIENESTAR</p>
          <h1 className="font-serif text-5xl md:text-8xl my-4 font-bold">El camino estructurado hacia una vida plena.</h1>
          <p className="text-xl md:text-2xl mb-8">Basado en los 8 pilares de la felicidad: bienestar físico, emocional, espiritual y más.</p>
          <Link to="/curso" className="inline-block bg-amber-500 text-gray-900 font-bold py-4 px-10 text-lg uppercase tracking-wider hover:bg-amber-600 transition-colors duration-300">
            Comienza Hoy <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-indigo-700 font-bold mb-12">Los 8 Pilares de la Felicidad</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {pillars.map((pillar, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="text-5xl text-emerald-600 mb-4">
                  <i className={`fas ${pillar.icon}`}></i>
                </div>
                <h3 className="font-bold text-lg text-gray-800">{pillar.title}</h3>
                <p className="text-sm text-gray-600 mt-1">Una breve descripción sobre la importancia de este pilar.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl text-indigo-700 font-bold">Empieza a transformarte (Gratis)</h2>
          <p className="mt-4 mb-8 text-lg">Conoce las preguntas esenciales para el autoconocimiento. Descarga nuestra guía gratuita y da el primer paso en tu viaje hacia el bienestar.</p>
          <form className="flex flex-col sm:flex-row justify-center gap-2 max-w-lg mx-auto">
            <input type="email" placeholder="Tu correo electrónico" className="flex-grow p-4 border border-gray-300 focus:ring-amber-500 focus:border-amber-500" required />
            <button type="submit" className="bg-emerald-600 text-white font-bold py-4 px-8 uppercase tracking-wider hover:bg-emerald-700 transition-colors duration-300">
              Descargar Guía
            </button>
          </form>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-24 bg-indigo-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">¿Lista para invertir en tu felicidad?</h2>
          <Link to="/curso" className="inline-block bg-amber-500 text-gray-900 font-bold py-4 px-10 text-lg uppercase tracking-wider hover:bg-amber-600 transition-colors duration-300">
            Inscríbete al Curso <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </section>
    </>
  );
};

export default HomePage;
