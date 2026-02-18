import React, { useEffect, useState } from 'react';
import api from '../api';
import { Search, Edit, Trash2, Plus, RefreshCw, X } from 'lucide-react';

const Workbench = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    // Modal State
    const [modalOpen, setModalOpen] = useState(false);
    const [currentLead, setCurrentLead] = useState(null);

    useEffect(() => {
        fetchLeads();
    }, [search, statusFilter]);

    const fetchLeads = async () => {
        setLoading(true);
        try {
            const res = await api.get('/leads', { params: { search, status: statusFilter } });
            setLeads(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this lead?')) return;
        try {
            await api.delete(`/leads/${id}`);
            fetchLeads();
        } catch (err) { alert('Failed to delete'); }
    };

    const openModal = (lead = null) => {
        setCurrentLead(lead || {
            companyName: '', dateOfMine: new Date().toISOString().split('T')[0], typeOfCompany: 'SaaS', noOfEmployees: '1-10',
            designation: '', emails: '', phoneNo: '', dateOfContact: '', address: '',
            status: 'New', interest: 'Medium',
            followUp1: '', response1: '', followUp2: '', response2: '', followUp3: '', response3: '',
            note: '', remark: ''
        });
        setModalOpen(true);
    };

    const closeModal = () => setModalOpen(false);

    // --- Lead Form Modal ---
    const LeadModal = () => {
        const [formData, setFormData] = useState(currentLead);

        const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

        const handleSubmit = async (e) => {
            e.preventDefault();
            try {
                if (formData.id) await api.put(`/leads/${formData.id}`, formData);
                else await api.post('/leads', formData);
                closeModal();
                fetchLeads();
            } catch (err) { alert('Save failed'); console.error(err); }
        };

        return (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                        <h3 className="font-bold text-lg text-slate-800">{formData.id ? `Edit #${formData.id}` : 'New Lead'}</h3>
                        <button onClick={closeModal}><X size={24} /></button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Basic */}
                        <div className="col-span-2 font-bold text-indigo-600 border-b pb-1 mb-2">Basic Info</div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">Company</label>
                            <input required name="companyName" value={formData.companyName} onChange={handleChange} className="w-full border rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">Date Mined</label>
                            <input type="date" name="dateOfMine" value={formData.dateOfMine} onChange={handleChange} className="w-full border rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">Type</label>
                            <select name="typeOfCompany" value={formData.typeOfCompany} onChange={handleChange} className="w-full border rounded p-2">
                                {['SaaS', 'Manufacturing', 'Retail', 'Agency', 'Other'].map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">Emails</label>
                            <input type="email" name="emails" value={formData.emails} onChange={handleChange} className="w-full border rounded p-2" />
                        </div>

                        {/* Sales */}
                        <div className="col-span-2 font-bold text-indigo-600 border-b pb-1 mb-2 mt-4">Sales Cycle</div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="w-full border rounded p-2">
                                {['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'].map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">Interest</label>
                            <select name="interest" value={formData.interest} onChange={handleChange} className="w-full border rounded p-2">
                                {['Low', 'Medium', 'High'].map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>

                        {/* Follow Ups */}
                        <div className="col-span-2 font-bold text-indigo-600 border-b pb-1 mb-2 mt-4">Follow Ups</div>
                        <div className="grid grid-cols-2 gap-2 border p-2 rounded bg-slate-50">
                            <input type="date" name="followUp1" value={formData.followUp1} onChange={handleChange} className="border rounded p-1 text-xs" />
                            <input placeholder="Response 1" name="response1" value={formData.response1} onChange={handleChange} className="border rounded p-1 text-xs" />
                        </div>
                        <div className="grid grid-cols-2 gap-2 border p-2 rounded bg-slate-50">
                            <input type="date" name="followUp2" value={formData.followUp2} onChange={handleChange} className="border rounded p-1 text-xs" />
                            <input placeholder="Response 2" name="response2" value={formData.response2} onChange={handleChange} className="border rounded p-1 text-xs" />
                        </div>

                        <div className="col-span-2 flex justify-end gap-3 mt-6 border-t pt-4">
                            <button type="button" onClick={closeModal} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded">Cancel</button>
                            <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save Lead</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    const getStatusColor = (s) => {
        const map = { 'New': 'bg-slate-100 text-slate-600', 'Contacted': 'bg-blue-100 text-blue-600', 'Qualified': 'bg-amber-100 text-amber-600', 'Won': 'bg-emerald-100 text-emerald-600', 'Lost': 'bg-red-100 text-red-600' };
        return map[s] || 'bg-slate-100';
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Sales Workbench</h2>
                <button onClick={() => openModal()} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm">
                    <Plus size={18} /> New Lead
                </button>
            </div>

            {/* Toolbar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6 flex gap-4 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                    <input
                        placeholder="Search companies, emails..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                        value={search} onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <select
                    className="border border-slate-200 rounded-lg px-4 py-2 bg-white"
                    value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    {['New', 'Contacted', 'Qualified', 'Won', 'Lost'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <button onClick={fetchLeads} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"><RefreshCw size={20} /></button>
            </div>

            {/* Grid */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                        <tr>
                            <th className="p-4 w-16">#ID</th>
                            <th className="p-4">Company</th>
                            <th className="p-4">Contact</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Score</th>
                            <th className="p-4">Next Action</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {loading ? <tr><td colSpan="7" className="p-8 text-center text-slate-400">Loading...</td></tr> :
                            leads.length === 0 ? <tr><td colSpan="7" className="p-8 text-center text-slate-400">No leads found.</td></tr> :
                                leads.map(lead => {
                                    // Check Alarm
                                    const today = new Date().toISOString().split('T')[0];
                                    const nextFu = [lead.followUp1, lead.followUp2, lead.followUp3].filter(d => d).sort()[0];
                                    const isAlarm = nextFu && nextFu <= today && lead.status !== 'Won' && lead.status !== 'Lost';

                                    return (
                                        <tr key={lead.id} className="hover:bg-slate-50 transition-colors group">
                                            <td className="p-4 text-slate-400">#{lead.id}</td>
                                            <td className="p-4">
                                                <div className="font-bold text-slate-800">{lead.companyName}</div>
                                                <div className="text-xs text-slate-500">{lead.typeOfCompany}</div>
                                            </td>
                                            <td className="p-4">
                                                <div>{lead.emails}</div>
                                                <div className="text-xs text-slate-400">{lead.phoneNo || '-'}</div>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(lead.status)}`}>{lead.status}</span>
                                            </td>
                                            <td className="p-4 font-mono font-bold text-slate-600">{lead.score}</td>
                                            <td className={`p-4 font-medium ${isAlarm ? 'text-red-500 animate-pulse' : 'text-slate-600'}`}>
                                                {nextFu ? new Date(nextFu).toLocaleDateString() : '-'}
                                            </td>
                                            <td className="p-4 text-right">
                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => openModal(lead)} className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded"><Edit size={16} /></button>
                                                    <button onClick={() => handleDelete(lead.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                        }
                    </tbody>
                </table>
            </div>

            {modalOpen && <LeadModal />}
        </div>
    );
};

export default Workbench;
