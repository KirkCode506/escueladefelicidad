
import React from 'react';

const CommunityPage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gray-50 text-center">
        <div className="container mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-indigo-700 font-bold">Conexión y Crecimiento</h1>
          <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">No estás sola en este camino. Nuestra comunidad es el corazón de la Escuela de la Felicidad.</p>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-800 font-bold">El Valor Agregado que Marca la Diferencia</h2>
            <p className="mt-4 text-lg">En un mundo cada vez más digital, la conexión humana auténtica es un pilar fundamental de la felicidad. Muchas personas se sienten solas, incluso rodeadas de gente. Nuestra comunidad es la solución: un espacio seguro, inspirador y de apoyo mutuo para compartir, aprender y crecer juntas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            {/* Feature 1 */}
            <div className="border border-gray-200 p-8">
              <div className="text-5xl text-emerald-600 mb-4">
                <i className="fas fa-users-rays"></i>
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">Grupos de Apoyo Privados</h3>
              <p>Accede a nuestros grupos exclusivos (vía Zoom o Facebook Groups) para consultas, compartir experiencias y recibir apoyo en un entorno confidencial y moderado por profesionales.</p>
            </div>
            {/* Feature 2 */}
            <div className="border border-gray-200 p-8">
              <div className="text-5xl text-emerald-600 mb-4">
                <i className="fas fa-champagne-glasses"></i>
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">Actividades Sociales</h3>
              <p>Participa en actividades mensuales, como cenas, talleres o retiros, diseñadas para fomentar la amistad y la conexión real entre los miembros de nuestra comunidad.</p>
            </div>
            {/* Feature 3 */}
            <div className="border border-gray-200 p-8">
              <div className="text-5xl text-emerald-600 mb-4">
                <i className="fas fa-hand-holding-heart"></i>
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">Coaching Personalizado</h3>
              <p>Para quienes buscan un acompañamiento más profundo, ofrecemos la opción de asesorías one-to-one con nuestros coaches certificados para acelerar tu crecimiento personal.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CommunityPage;
