import React, { useEffect, useState } from 'react';
import api from '../api';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Pipeline = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await api.get('/leads');
            setLeads(res.data);
        } catch (err) { console.error('Failed to load'); }
        finally { setLoading(false); }
    };

    const moveLead = async (lead, direction) => {
        const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
        const currentIndex = stages.indexOf(lead.status);
        let newStatus = lead.status;

        if (direction === 'next' && currentIndex < stages.length - 1) {
            newStatus = stages[currentIndex + 1];
        } else if (direction === 'prev' && currentIndex > 0) {
            newStatus = stages[currentIndex - 1];
        }

        if (newStatus !== lead.status) {
            try {
                // Optimistic update
                const updatedLeads = leads.map(l => l.id === lead.id ? { ...l, status: newStatus } : l);
                setLeads(updatedLeads);

                await api.put(`/leads/${lead.id}`, { ...lead, status: newStatus });
            } catch (err) {
                console.error('Move failed', err);
                fetchLeads(); // Revert on error
            }
        }
    };

    const renderColumn = (stage, color) => {
        const stageLeads = leads.filter(l => l.status === stage);

        return (
            <div className="flex-shrink-0 w-72 h-full flex flex-col bg-slate-50/50 rounded-xl border border-slate-200">
                <div className={`p-3 font-bold text-sm tracking-wide uppercase border-b border-slate-200 flex justify-between items-center text-${color}-600 bg-${color}-50/50 rounded-t-xl`}>
                    {stage}
                    <span className="bg-white px-2 py-0.5 rounded-full text-xs shadow-sm border border-slate-100 text-slate-500">{stageLeads.length}</span>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                    {stageLeads.map(lead => (
                        <div key={lead.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 hover:shadow-md transition-shadow group relative">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-slate-800 text-sm truncate pr-2">{lead.companyName}</h4>
                                <div className="text-xs font-mono bg-slate-100 px-1 rounded text-slate-500">{lead.score}</div>
                            </div>

                            <div className="text-xs text-slate-500 mb-2 truncate">{lead.emails}</div>

                            <div className="flex justify-between items-center">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${lead.interest === 'High' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                                    {lead.interest === 'High' ? '🔥 Hot' : lead.interest}
                                </span>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {stage !== 'New' && (
                                        <button onClick={() => moveLead(lead, 'prev')} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600"><ArrowLeft size={14} /></button>
                                    )}
                                    {stage !== 'Won' && stage !== 'Lost' && (
                                        <button onClick={() => moveLead(lead, 'next')} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600"><ArrowRight size={14} /></button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (loading) return <div className="p-8 text-center text-slate-400">Loading Pipeline...</div>;

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-2xl font-bold mb-6 text-slate-800 flex-shrink-0">Visual Pipeline</h2>

            <div className="flex-1 flex gap-4 overflow-x-auto pb-4 items-start">
                {renderColumn('New', 'slate')}
                {renderColumn('Contacted', 'blue')}
                {renderColumn('Qualified', 'amber')}
                {renderColumn('Proposal', 'violet')}
                {renderColumn('Won', 'emerald')}
                {renderColumn('Lost', 'red')}
            </div>
        </div>
    );
};

export default Pipeline;
