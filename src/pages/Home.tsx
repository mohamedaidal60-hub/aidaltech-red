import { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
    Code, Database, Globe, Smartphone, MessageSquare, CheckCircle, Menu, X,
    Rocket, Shield, Zap, Search, Cpu, BarChart, Mail, Phone, Clock, Gift
} from 'lucide-react';
import { sql } from '../lib/db';
import toast from 'react-hot-toast';

// --- ANIMATION VARIANTS ---

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
};

const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.1 } }
};

// --- COMPONENTS ---

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();
    const backgroundColor = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.9)"]);

    return (
        <motion.nav
            style={{ backgroundColor }}
            className="fixed w-full z-50 backdrop-blur-sm border-b border-transparent transition-all duration-300"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex-shrink-0 flex items-center"
                    >
                        <span className="text-3xl font-black tracking-tighter text-usma-black">
                            AIDAL<span className="text-usma-red">TECH</span>
                        </span>
                    </motion.div>
                    <div className="hidden md:flex space-x-10 items-center">
                        {['Services', 'Processus', 'Technologies', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-gray-900 hover:text-usma-red font-bold transition-all hover:scale-105"
                            >
                                {item}
                            </a>
                        ))}
                        <a href="#contact" className="btn-primary py-2.5">Devis Gratuit</a>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-usma-black">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden bg-white shadow-2xl overflow-hidden"
                    >
                        <div className="px-4 pt-4 pb-8 space-y-3">
                            {['Services', 'Processus', 'Technologies', 'Contact'].map((item) => (
                                <a
                                    key={item}
                                    onClick={() => setIsOpen(false)}
                                    href={`#${item.toLowerCase()}`}
                                    className="block px-4 py-3 text-lg font-bold text-usma-black hover:bg-red-50 hover:text-usma-red rounded-xl"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

const ServiceCard = ({ icon: Icon, title, description, details }: { icon: any, title: string, description: string, details: string[] }) => {
    const [, setIsHovered] = useState(false);

    return (
        <motion.div
            variants={fadeInUp}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="card group relative overflow-hidden bg-white border border-gray-100 p-8 cursor-default"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-red-100 transition-colors"></div>

            <div className="relative z-10">
                <div className="w-16 h-16 bg-usma-black text-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-usma-red group-hover:rotate-12 transition-all duration-500 shadow-xl">
                    <Icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-usma-red transition-colors">{title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">{description}</p>

                <div className="space-y-3">
                    {details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-500 group-hover:text-gray-900 transition-colors">
                            <Zap size={14} className="text-usma-red" />
                            {detail}
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const ProcessStep = ({ number, title, content, icon: Icon }: { number: string, title: string, content: string, icon: any }) => (
    <motion.div
        variants={fadeInUp}
        className="relative pl-12 pb-12 last:pb-0 border-l-2 border-dashed border-gray-200"
    >
        <div className="absolute left-[-21px] top-0 w-10 h-10 bg-usma-red text-white font-black flex items-center justify-center rounded-xl shadow-lg ring-8 ring-white">
            {number}
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-red-100">
            <div className="flex items-center gap-4 mb-3">
                <Icon className="text-usma-red" size={24} />
                <h3 className="text-xl font-bold">{title}</h3>
            </div>
            <p className="text-gray-600 leading-relaxed font-medium">{content}</p>
        </div>
    </motion.div>
);

// --- MAIN PAGE ---

const Home = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: 'web', message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    service: formData.service,
                    description: formData.message
                })
            });

            if (!response.ok) throw new Error('API error');
            
            toast.success('🚀 Demande envoyée ! On vous contacte sous 24h.');
            setFormData({ name: '', email: '', phone: '', service: 'web', message: '' });
        } catch (err) {
            console.error('Submit error:', err);
            toast.error('Erreur technique. Contactez-nous via WhatsApp.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white min-h-screen selection:bg-usma-red selection:text-white overflow-x-hidden">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative min-h-screen flex items-center pt-20">
                <div className="absolute top-0 right-0 w-full h-full -z-20 overflow-hidden">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0] }}
                        transition={{ duration: 20, repeat: Infinity }}
                        className="absolute -right-20 -top-20 w-[800px] h-[800px] bg-red-50 rounded-full blur-[120px]"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 bg-usma-black text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8"
                        >
                            <Zap size={14} className="text-usma-red fill-usma-red" />
                            Excellence Technologique
                        </motion.div>
                        <h1 className="text-6xl lg:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                            BÂTISSONS LE <br /> <span className="text-usma-red italic">FUTUR</span> ENSEMBLE.
                        </h1>
                        <p className="text-xl text-gray-500 font-medium mb-12 max-w-xl leading-relaxed">
                            Nous fusionnons <span className="text-usma-black font-bold">Innovation IA</span> et
                            <span className="text-usma-black font-bold"> Code de Précision</span> pour propulser votre entreprise au sommet.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-6 items-center">
                            <a href="#contact" className="btn-primary px-10 py-5 text-xl">Lancer mon projet</a>
                            <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg border border-gray-100">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full border-3 border-white bg-gray-200 overflow-hidden shadow-md">
                                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Client${i}`} alt="client" />
                                        </div>
                                    ))}
                                </div>
                                <div className="border-l-2 border-gray-200 pl-3">
                                    <span className="text-2xl font-black text-usma-black">+180</span>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Clients Satisfaits</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, rotate: 10, y: 50 }}
                        animate={{ opacity: 1, rotate: 0, y: 0 }}
                        transition={{ duration: 1 }}
                        className="flex-1 relative hidden lg:block"
                    >
                        <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-[2rem] p-8 shadow-[0_50px_100px_rgba(227,6,19,0.2)]">
                            {/* SVG Dashboard Illustration */}
                            <div className="bg-gray-800 rounded-2xl p-6 space-y-4">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="text-gray-500 text-xs font-mono">dashboard.aidaltech.dz</div>
                                </div>

                                {/* Chart Bars */}
                                <div className="grid grid-cols-6 gap-3 h-40 items-end">
                                    {[60, 85, 45, 95, 70, 88].map((height, i) => (
                                        <div key={i} className="relative group">
                                            <div
                                                className="bg-gradient-to-t from-usma-red to-red-400 rounded-t-lg transition-all duration-500 group-hover:from-red-600 group-hover:to-red-300"
                                                style={{ height: `${height}%` }}
                                            ></div>
                                            <div className="text-center mt-2 text-xs text-gray-500 font-bold">{height}%</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-3 gap-4 mt-6">
                                    <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
                                        <div className="text-green-400 text-2xl font-black">↑ 24%</div>
                                        <div className="text-gray-400 text-xs mt-1">Performance</div>
                                    </div>
                                    <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
                                        <div className="text-blue-400 text-2xl font-black">1.2M</div>
                                        <div className="text-gray-400 text-xs mt-1">Utilisateurs</div>
                                    </div>
                                    <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
                                        <div className="text-usma-red text-2xl font-black">99.9%</div>
                                        <div className="text-gray-400 text-xs mt-1">Uptime</div>
                                    </div>
                                </div>
                            </div>
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -top-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100"
                            >
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center"><CheckCircle /></div>
                                    <span className="font-black text-xs uppercase text-gray-400">Statut Projet</span>
                                </div>
                                <p className="text-lg font-bold">99.9% Performance</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* --- SERVICES SECTION --- */}
            <section id="services" className="py-32 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        variants={fadeInUp}
                        className="text-center mb-24"
                    >
                        <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-6 uppercase">Nos Services <span className="text-usma-red outline-text">Elite</span></h2>
                        <div className="w-24 h-2 bg-usma-red mx-auto mb-8 rounded-full"></div>
                        <p className="max-w-2xl mx-auto text-lg font-medium text-gray-500">
                            Des technologies de pointe maîtrisées pour transformer votre vision en avantage compétitif.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                    >
                        <ServiceCard
                            icon={Globe}
                            title="Web & Cloud Écosystème"
                            description="Progressive Web Apps (PWA), Plateformes SaaS, et dashboards interactifs."
                            details={["Next.js / React Expertise", "SEO Temps Réel", "Haute Disponibilité"]}
                        />
                        <ServiceCard
                            icon={Smartphone}
                            title="Apps Mobiles Cross-Platform"
                            description="React Native et Flutter pour des performances natives avec un seul code-base."
                            details={["iOS & Android", "Offline First", "UI/UX Fluide"]}
                        />
                        <ServiceCard
                            icon={Cpu}
                            title="Intelligence Artificielle"
                            description="Automatisation intelligente, prédictions de données et intégration LLM/Chatbots."
                            details={["Machine Learning", "NLP / Vision", "Automation 24h/7"]}
                        />
                        <ServiceCard
                            icon={Database}
                            title="Solutions ERP / Odoo"
                            description="Optimisation de vos ressources d'entreprise et gestion des stocks automatisée."
                            details={["Custom Modules", "CRM Intégration", "Migration de Données"]}
                        />
                        <ServiceCard
                            icon={Shield}
                            title="Sécurité & Audit"
                            description="Protection de vos données et infrastructure contre toutes les menaces modernes."
                            details={["Pentesting", "Conformité", "Chiffrement Bout-en-Bout"]}
                        />
                        <ServiceCard
                            icon={Search}
                            title="Branding & Stratégie"
                            description="Identité visuelle forte pour vous différencier sur le marché algérien et mondial."
                            details={["Logo Design", "Marketing Digital", "Copywriting"]}
                        />
                    </motion.div>
                </div>
            </section>

            {/* --- PROCESS SECTION --- */}
            <section id="processus" className="py-32 bg-usma-black text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                    <Globe size={800} className="translate-x-[-20%] translate-y-[-20%]" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div variants={fadeInUp}>
                            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-10 leading-[0.9]">
                                NOTRE <span className="text-usma-red uppercase">MÉTHODOLOGIE</span> <br /> DE SUCCÈS.
                            </h2>
                            <div className="space-y-4 mb-12">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-usma-red flex items-center justify-center font-bold">1</div>
                                    <p className="font-black text-xl">Transparence Totale</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-usma-red flex items-center justify-center font-bold">2</div>
                                    <p className="font-black text-xl">Zéro Frais Cachés</p>
                                </div>
                            </div>
                            <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md">
                                <h4 className="text-usma-red font-black uppercase text-sm mb-4">Avantages Exclusifs</h4>
                                <ul className="space-y-4">
                                    <li className="flex gap-4">
                                        <Gift className="text-usma-red flex-shrink-0" />
                                        <p className="text-gray-300 font-medium">Base de données <span className="text-white font-bold">8 GO Offerte</span> (Valeur 15€/mois).</p>
                                    </li>
                                    <li className="flex gap-4">
                                        <Clock className="text-usma-red flex-shrink-0" />
                                        <p className="text-gray-300 font-medium">Service Technique <span className="text-white font-bold">24h/24 & 7j/7</span> Illimité.</p>
                                    </li>
                                    <li className="flex gap-4">
                                        <Zap className="text-usma-red flex-shrink-0" />
                                        <p className="text-gray-300 font-medium">Le <span className="text-white font-bold">Code Source</span> vous appartient à vie.</p>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>

                        <div className="space-y-2">
                            <ProcessStep
                                number="01"
                                title="Contact & Cadrage"
                                content="Vous nous expliquez votre vision. Si vous avez un cahier des charges, nous l'analysons gratuitement."
                                icon={Mail}
                            />
                            <ProcessStep
                                number="02"
                                title="Devis & Engagement"
                                content="Nous émettons un devis et une facture. Début des travaux après un acompte de 50%."
                                icon={BarChart}
                            />
                            <ProcessStep
                                number="03"
                                title="Développement Sprints"
                                content="Construction de votre solution par nos ingénieurs avec des points réguliers."
                                icon={Code}
                            />
                            <ProcessStep
                                number="04"
                                title="Validation & Tests"
                                content="Tests rigoureux en conditions réelles et validation finale par vos soins."
                                icon={Shield}
                            />
                            <ProcessStep
                                number="05"
                                title="Livraison & Transfert"
                                content="Paiement des 50% restants. Transfert du code, configuration du domaine et déploiement."
                                icon={Rocket}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- TECHNOLOGIES --- */}
            <section id="technologies" className="py-24 animate-fade-in">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.3em] mb-12">Maîtrise Technologique</h3>
                    <div className="flex flex-wrap justify-between items-center gap-12 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <span className="text-4xl font-black">REACT</span>
                        <span className="text-4xl font-black">NEXT.JS</span>
                        <span className="text-4xl font-black">NODE.JS</span>
                        <span className="text-4xl font-black">SUPABASE</span>
                        <span className="text-4xl font-black">PYTHON</span>
                        <span className="text-4xl font-black">ODOO</span>
                        <span className="text-4xl font-black">AWS</span>
                    </div>
                </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section id="contact" className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                        <motion.div variants={fadeInUp}>
                            <h2 className="text-5xl font-black mb-10 leading-none">PRÊT À <br /> DOMINER VOTRE <br /><span className="text-usma-red outline-text">MARCHÉ ?</span></h2>
                            <div className="space-y-8">
                                {[
                                    { icon: Phone, label: "Appelez-nous", val: "+213 777 43 95 40" },
                                    { icon: Mail, label: "Email Pro", val: "aidalmimo@gmail.com" },
                                    { icon: MessageSquare, label: "WhatsApp Direct", val: "Disponibilité 24/7" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-usma-red shadow-lg">
                                            <item.icon size={28} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{item.label}</p>
                                            <p className="text-2xl font-black">{item.val}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="bg-white p-10 rounded-[2.5rem] shadow-2xl relative"
                        >
                            <div className="absolute -top-6 -right-6 w-24 h-24 bg-usma-red rounded-full flex items-center justify-center text-white font-black text-xl -rotate-12 shadow-xl z-10">
                                OFFRE -50%
                            </div>
                            <h3 className="text-3xl font-black mb-8">Devis Express</h3>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <input required placeholder="Votre Nom" className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                <input required type="email" placeholder="Votre Email" className="input-field" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                <input placeholder="Téléphone / WhatsApp" className="input-field" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                                <select className="input-field" value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })}>
                                    <option value="web">Web Development</option>
                                    <option value="mobile">Mobile App</option>
                                    <option value="ia">Intelligence Artificielle</option>
                                    <option value="erp">ERP & Odoo</option>
                                </select>
                                <textarea rows={4} placeholder="Votre Message" className="input-field" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                                <button disabled={loading} className="w-full btn-primary py-5 text-xl font-black rounded-2xl">
                                    {loading ? 'ENVOI...' : 'DEMANDER MON DEVIS'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="bg-usma-black text-white py-20 pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10 pb-16 flex flex-col md:flex-row justify-between items-center gap-12">
                    <span className="text-5xl font-black tracking-tighter">AIDAL<span className="text-usma-red italic">TECH</span></span>
                    <div className="flex gap-10 font-bold uppercase tracking-widest text-sm">
                        <a href="#services" className="hover:text-usma-red transition-all">Services</a>
                        <a href="#processus" className="hover:text-usma-red transition-all">Processus</a>
                        <a href="#contact" className="hover:text-usma-red transition-all">Contact</a>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-bold">
                    <p>© 2026 AIDALTECH ALGERIA. ALL RIGHTS RESERVED.</p>
                    <p className="mt-4 md:mt-0 italic">"Pulsé par la Passion, Construit pour la Performance"</p>
                </div>
            </footer>

            {/* --- FLOATING CHATBOT / WHATSAPP --- */}
            <a
                href="https://wa.me/213777439540"
                target="_blank"
                rel="noreferrer"
                className="fixed bottom-10 right-10 z-50 flex items-center justify-center"
            >
                <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="bg-[#25D366] text-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] transition-all flex items-center gap-4 group overflow-hidden"
                >
                    <MessageSquare size={32} fill="white" />
                    <div className="flex flex-col border-l border-white/20 pl-4">
                        <span className="text-[10px] font-black uppercase opacity-60">En ligne maintenant</span>
                        <span className="text-lg font-black leading-none">CHAT WHATSAPP</span>
                    </div>
                </motion.div>
            </a>

            {/* Background Decorative Mesh */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-50 opacity-[0.03]">
                <div className="absolute inset-0 bg-[radial-gradient(#E30613_1px,transparent_1px)] [background-size:40px_40px]"></div>
            </div>
        </div>
    );
};

export default Home;
