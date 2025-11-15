
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Placeholder for form submission logic
        alert('Consulta enviada. Nos pondremos en contacto contigo pronto.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <>
            {/* Hero Section */}
            <section className="py-20 md:py-32 bg-gray-50 text-center">
                <div className="container mx-auto px-6">
                    <h1 className="font-serif text-4xl md:text-6xl text-indigo-700 font-bold">Conversemos</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">Estamos aquí para responder tus preguntas y acompañarte en tu primer paso.</p>
                </div>
            </section>

            {/* Contact Layout Section */}
            <section className="py-20 md:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Left Column: Info */}
                        <div>
                            <h2 className="font-serif text-3xl font-bold text-gray-800 mb-4">Inicia tu Consulta</h2>
                            <p className="mb-8 text-lg">Si tienes dudas sobre el curso, la comunidad o simplemente quieres saber más sobre nuestra filosofía, no dudes en escribirnos. Nos encantará escucharte.</p>
                            
                            <div className="space-y-6">
                                <div className="flex items-center">
                                    <i className="fas fa-envelope text-amber-500 text-2xl w-8"></i>
                                    <span className="ml-4 text-gray-700">hola@escuelafelicidad.com</span>
                                </div>
                                <div className="flex items-center">
                                    <i className="fas fa-phone text-amber-500 text-2xl w-8"></i>
                                    <span className="ml-4 text-gray-700">+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center">
                                    <i className="fas fa-clock text-amber-500 text-2xl w-8"></i>
                                    <span className="ml-4 text-gray-700">Horario: Lunes a Viernes, 9am - 5pm</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre</label>
                                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full p-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full p-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Teléfono</label>
                                    <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full p-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mensaje</label>
                                    <textarea name="message" id="message" rows={6} value={formData.message} onChange={handleChange} required className="mt-1 block w-full p-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                                </div>
                                <div>
                                    <button type="submit" className="w-full bg-gray-800 text-white font-bold py-4 px-8 uppercase tracking-wider hover:bg-gray-900 transition-colors duration-300">
                                        Enviar Consulta
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 text-center">Nota Legal Placeholder: Al enviar este formulario, aceptas nuestra política de privacidad. Esta información se utilizará exclusivamente para responder a tu consulta y no se compartirá con terceros, en cumplimiento con la normativa legal y fiscal aplicable.</p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactPage;
