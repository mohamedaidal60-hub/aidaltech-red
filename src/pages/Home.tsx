import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Globe, Smartphone, MessageSquare, CheckCircle, Menu, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

// --- COMPONENTS ---

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-usma-red to-usma-black">
                            AIDALTECH
                        </span>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#services" className="text-gray-700 hover:text-usma-red font-medium transition-colors">Services</a>
                        <a href="#process" className="text-gray-700 hover:text-usma-red font-medium transition-colors">Processus</a>
                        <a href="#contact" className="btn-primary">Devis Gratuit</a>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-white shadow-lg absolute w-full"
                >
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <a href="#services" className="block px-3 py-2 text-gray-800 hover:bg-red-50 hover:text-usma-red rounded-md">Services</a>
                        <a href="#process" className="block px-3 py-2 text-gray-800 hover:bg-red-50 hover:text-usma-red rounded-md">Processus</a>
                        <a href="#contact" className="block px-3 py-2 mt-4 bg-usma-red text-white text-center rounded-md font-bold">Devis Gratuit</a>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

const ServiceCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-usma-red/30 transition-all duration-300 group"
    >
        <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-usma-red transition-colors duration-300">
            <Icon className="text-usma-red group-hover:text-white w-7 h-7 transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
);

const ContactForm = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: 'web', message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { error } = await supabase.from('leads').insert([{
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                service: formData.service,
                description: formData.message
            }]);

            if (error) throw error;
            toast.success('Message envoyé ! Nous vous recontacterons très vite.');
            setFormData({ name: '', email: '', phone: '', service: 'web', message: '' });
        } catch (error) {
            console.error(error);
            toast.error("Erreur lors de l'envoi. Contactez-nous sur WhatsApp.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border-t-4 border-usma-red">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                    <input
                        required
                        type="text"
                        className="input-field"
                        placeholder="Mohamed Aidal"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                        required
                        type="email"
                        className="input-field"
                        placeholder="contact@exemple.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                    type="tel"
                    className="input-field"
                    placeholder="05 XX XX XX XX"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service souhaité</label>
                <select
                    className="input-field bg-white"
                    value={formData.service}
                    onChange={e => setFormData({ ...formData, service: e.target.value })}
                >
                    <option value="web">Développement Web</option>
                    <option value="mobile">Application Mobile</option>
                    <option value="ia">Intelligence Artificielle</option>
                    <option value="erp">ERP / Odoo</option>
                    <option value="design">Design & Branding</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                    rows={4}
                    className="input-field"
                    placeholder="Décrivez votre projet..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
            </div>

            <button disabled={loading} type="submit" className="w-full btn-primary py-4 text-lg shadow-red-200">
                {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
            </button>
        </form>
    );
};

const WhatsAppButton = () => (
    <a
        href="https://wa.me/213777439540"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all duration-300 hover:scale-110 flex items-center gap-2 group"
    >
        <MessageSquare size={28} fill="white" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold">
            Discuter sur WhatsApp
        </span>
    </a>
);

// --- MAIN PAGE ---

const Home = () => {
    return (
        <div className="min-h-screen bg-white text-gray-900 selection:bg-red-100 selection:text-usma-red">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 right-0 -z-10 opacity-10">
                    <div className="w-[600px] h-[600px] bg-usma-red rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-block px-4 py-1.5 bg-red-50 text-usma-red rounded-full font-semibold text-sm mb-6 border border-red-100">
                                🚀 Agence Digitale en Algérie
                            </div>
                            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                                Transformez vos idées en <span className="text-usma-red">Réalité Digitale</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
                                Spécialistes en développement Web, Mobile et Intelligence Artificielle.
                                Nous créons des solutions sur mesure qui propulsent votre business.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a href="#contact" className="btn-primary text-center">
                                    Démarrer mon projet
                                </a>
                                <a href="#services" className="btn-secondary bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 text-center">
                                    Découvrir nos services
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            {/* Abstract decorative elements representing tech */}
                            <div className="relative z-10 bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 shadow-2xl skew-y-3 transform hover:skew-y-2 transition-all duration-500">
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="text-gray-400 font-mono text-sm leading-relaxed">
                                    <p><span className="text-purple-400">const</span> <span className="text-blue-400">agency</span> = <span className="text-yellow-400">new</span> <span className="text-green-400">AidalTech</span>();</p>
                                    <p className="mt-2">agency.<span className="text-blue-400">create</span>({'{'}</p>
                                    <p className="pl-4">quality: <span className="text-green-400">'Premium'</span>,</p>
                                    <p className="pl-4">speed: <span className="text-orange-400">100</span>,</p>
                                    <p className="pl-4">design: <span className="text-usma-red">'USMA_Style'</span></p>
                                    <p>{'}'});</p>
                                    <p className="mt-4"><span className="text-gray-500">// Ready to deploy...</span></p>
                                </div>
                            </div>
                            <div className="absolute -bottom-10 -left-10 w-full h-full border-2 border-usma-red/20 rounded-3xl -z-10 skew-y-3"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Nos Expertises</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Une palette complète de services technologiques pour couvrir tous vos besoins digitaux.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={Globe}
                            title="Sites Web Modernes"
                            description="Création de sites vitrines et e-commerce ultra-rapides, optimisés pour le SEO et mobiles."
                        />
                        <ServiceCard
                            icon={Smartphone}
                            title="Applications Mobiles"
                            description="Développement d'apps natives (iOS & Android) fluides et intuitives pour vos utilisateurs."
                        />
                        <ServiceCard
                            icon={Database}
                            title="Systèmes ERP / Odoo"
                            description="Intégration de logiciels de gestion pour optimiser les processus de votre entreprise."
                        />
                        <ServiceCard
                            icon={Code}
                            title="Développement Sur Mesure"
                            description="Des solutions logicielles complexes adaptées exactement à votre métier."
                        />
                        <ServiceCard
                            icon={CheckCircle}
                            title="Consulting & Audit"
                            description="Accompagnement stratégique pour votre transformation numérique."
                        />
                        <ServiceCard
                            icon={MessageSquare}
                            title="Chatbots & IA"
                            description="Automatisation de votre support client grâce à l'intelligence artificielle."
                        />
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Parlons de votre projet</h2>
                            <p className="text-lg text-gray-600 mb-8">
                                Vous avez une idée ? Un besoin spécifique ? Remplissez le formulaire et nous vous répondrons sous 24h.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-usma-red">
                                        <Smartphone size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-semibold">Téléphone / WhatsApp</p>
                                        <p className="text-lg font-bold">+213 777 43 95 40</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-usma-red">
                                        <MessageSquare size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-semibold">Email</p>
                                        <p className="text-lg font-bold">aidalmimo@gmail.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-usma-black text-white py-12 border-t border-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-3xl font-bold text-white mb-4 block">AIDALTECH</span>
                    <p className="text-gray-400">© 2026 AidalTech. Tous droits réservés.</p>
                    <p className="text-gray-600 text-sm mt-2">Designed with passion in Algeria.</p>
                </div>
            </footer>

            <WhatsAppButton />
        </div>
    );
};

export default Home;
