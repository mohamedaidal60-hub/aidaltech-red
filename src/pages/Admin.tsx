import { useState, useEffect } from 'react';
import { LogOut, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import React from 'react';

const Admin = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [leads, setLeads] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [password, setPassword] = useState('');
    const [adminPassword, setAdminPassword] = useState('');

    useEffect(() => {
        const savedAuth = localStorage.getItem('aidaltech_admin_auth');
        const savedPass = localStorage.getItem('aidaltech_admin_pass');
        if (savedAuth === 'true' && savedPass) {
            setIsLoggedIn(true);
            setAdminPassword(savedPass);
            fetchLeads(savedPass);
        }
        setLoading(false);
    }, []);

    const fetchLeads = async (pass: string) => {
        try {
            const response = await fetch(`/api/leads?password=${pass}`);
            if (!response.ok) throw new Error('API error');
            const data = await response.json();
            setLeads(data || []);
        } catch (error) {
            console.error('Error fetching leads:', error);
            toast.error('Erreur chargement leads');
        }
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mot de passe par défaut pour le prototype : aidal2026
        if (password === 'aidal2026') {
            setIsLoggedIn(true);
            setAdminPassword(password);
            localStorage.setItem('aidaltech_admin_auth', 'true');
            localStorage.setItem('aidaltech_admin_pass', password);
            toast.success('Bienvenue Admin !');
            fetchLeads(password);
        } else {
            toast.error('Mot de passe incorrect');
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setAdminPassword('');
        localStorage.removeItem('aidaltech_admin_auth');
        localStorage.removeItem('aidaltech_admin_pass');
        toast.success('Déconnecté');
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Supprimer ce message ?')) return;

        try {
            const response = await fetch(`/api/leads?id=${id}&password=${adminPassword}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('API error');
            toast.success('Message supprimé');
            fetchLeads(adminPassword);
        } catch (error) {
            toast.error('Erreur suppression');
        }
    };

    if (loading && !isLoggedIn) return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-usma-black">Espace Admin</h1>
                        <p className="text-gray-500 mt-2">Connectez-vous pour voir les demandes</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe de sécurité</label>
                            <input
                                type="password"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-usma-red focus:border-usma-red outline-none"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-usma-red hover:bg-black transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            Accéder au Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-bold text-usma-red">Admin Dashboard</span>
                        </div>
                        <div className="flex items-center">
                            <button
                                onClick={handleLogout}
                                className="flex items-center text-gray-600 hover:text-red-600 transition-colors"
                            >
                                <LogOut size={20} className="mr-2" /> Déconnexion
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <h2 className="text-2xl font-bold mb-6">Demandes reçues ({leads.length})</h2>

                    <div className="flex flex-col gap-4">
                        {leads.length === 0 ? (
                            <p className="text-gray-500 text-center py-10 bg-white rounded-lg shadow-sm">Aucune demande pour le moment.</p>
                        ) : (
                            leads.map((lead) => (
                                <div key={lead.id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                                    <div className="px-4 py-5 sm:p-6 flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-lg leading-6 font-medium text-gray-900">{lead.name}</h3>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    {lead.service}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-500">{lead.email} • {lead.phone}</p>
                                            <div className="mt-4 text-sm text-gray-900 bg-gray-50 p-3 rounded-md border border-gray-100">
                                                {lead.description || 'Pas de description'}
                                            </div>
                                            <p className="mt-2 text-xs text-gray-400">
                                                Reçu le {new Date(lead.created_at).toLocaleDateString()} à {new Date(lead.created_at).toLocaleTimeString()}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => handleDelete(lead.id)}
                                            className="text-gray-400 hover:text-red-600 transition-colors p-2"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Admin;

