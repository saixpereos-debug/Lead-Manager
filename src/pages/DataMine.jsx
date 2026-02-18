import React, { useState } from 'react';
import api from '../api';
import { Pickaxe, CheckCircle, AlertCircle } from 'lucide-react';

const DataMine = () => {
    const [formData, setFormData] = useState({
        companyName: '', dateOfMine: new Date().toISOString().split('T')[0], typeOfCompany: 'SaaS',
        emails: '', designation: '', phoneNo: '', interest: 'Medium'
    });
    const [status, setStatus] = useState(null); // 'success' | 'error'

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/leads', { ...formData, status: 'New' });
            setStatus('success');
            // Reset crucial fields, keep date
            setFormData(prev => ({
                ...prev, companyName: '', emails: '', designation: '', phoneNo: ''
            }));
            setTimeout(() => setStatus(null), 3000);
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Pickaxe size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Quick Data Entry</h2>
                        <p className="text-sm text-slate-400">Rapidly log mined leads into the system.</p>
                    </div>
                </div>

                {status === 'success' && (
                    <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                        <CheckCircle size={18} /> Lead saved successfully! Ready for the next one.
                    </div>
                )}
                {status === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                        <AlertCircle size={18} /> Failed to save lead. Please try again.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Company Name</label>
                            <input required name="companyName" value={formData.companyName} onChange={handleChange}
                                className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                                placeholder="e.g. Acme Corp"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Date Mined</label>
                            <input type="date" required name="dateOfMine" value={formData.dateOfMine} onChange={handleChange}
                                className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Type</label>
                            <select name="typeOfCompany" value={formData.typeOfCompany} onChange={handleChange}
                                className="w-full p-2.5 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option>SaaS</option><option>Manufacturing</option><option>Retail</option><option>Agency</option><option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Designation</label>
                            <input name="designation" value={formData.designation} onChange={handleChange}
                                className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="e.g. CTO"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1">Email Address</label>
                        <input type="email" name="emails" value={formData.emails} onChange={handleChange}
                            className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="contact@company.com"
                        />
                    </div>

                    <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-indigo-200">
                        add Lead to Database
                    </button>

                </form>
            </div>
        </div>
    );
};

export default DataMine;
