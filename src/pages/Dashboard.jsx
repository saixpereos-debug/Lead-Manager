import React, { useEffect, useState } from 'react';
import api from '../api';
import { TrendingUp, AlertTriangle, Users, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard = () => {
    const [stats, setStats] = useState({ total: 0, alarms: 0, conversion: 0, hot: 0 });
    const [funnelData, setFunnelData] = useState([]);
    const [insights, setInsights] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await api.get('/leads');
            const leads = res.data;

            // Calculate Stats
            const total = leads.length;
            const won = leads.filter(l => l.status === 'Won').length;
            const hot = leads.filter(l => l.interest === 'High').length;

            // Alarms (Overdue followups)
            const today = new Date().toISOString().split('T')[0];
            let alarms = 0;
            leads.forEach(l => {
                if (l.followUp1 && l.followUp1 <= today && l.status !== 'Won' && l.status !== 'Lost') alarms++;
                else if (l.followUp2 && l.followUp2 <= today && l.status !== 'Won' && l.status !== 'Lost') alarms++;
                else if (l.followUp3 && l.followUp3 <= today && l.status !== 'Won' && l.status !== 'Lost') alarms++;
            });

            setStats({
                total,
                alarms,
                conversion: total ? Math.round((won / total) * 100) : 0,
                hot
            });

            // Funnel
            const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
            const funnel = stages.map(stage => ({
                name: stage,
                count: leads.filter(l => l.status === stage).length
            }));
            setFunnelData(funnel);

            // Insights
            const newInsights = [];
            if (alarms > 0) newInsights.push({ type: 'danger', msg: `You have ${alarms} overdue follow-ups!` });
            if (hot > 0) newInsights.push({ type: 'success', msg: `${hot} leads are marked High Interest. Focus on them.` });
            const stuck = leads.filter(l => l.status === 'New' && l.interest === 'High').length;
            if (stuck > 0) newInsights.push({ type: 'warning', msg: `${stuck} High Interest leads are still in 'New' status.` });

            setInsights(newInsights);

        } catch (err) {
            console.error("Failed to fetch dashboard data", err);
        }
    };

    const StatCard = ({ title, value, icon: Icon, color, trend }) => (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{title}</p>
                <h3 className="text-3xl font-bold mt-2 text-slate-800">{value}</h3>
                {trend && <p className={`text-xs mt-2 font-medium ${trend.includes('+') ? 'text-emerald-600' : 'text-slate-400'}`}>{trend}</p>}
            </div>
            <div className={`p-4 rounded-full bg-${color}-50 text-${color}-600`}>
                <Icon size={28} />
            </div>
        </div>
    );

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Command Center</h2>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Leads" value={stats.total} icon={Users} color="indigo" trend="+12% this week" />
                <StatCard title="Action Required" value={stats.alarms} icon={AlertTriangle} color="red" trend="Overdue Items" />
                <StatCard title="Conversion Rate" value={`${stats.conversion}%`} icon={TrendingUp} color="emerald" trend="vs 5% avg" />
                <StatCard title="Hot Prospects" value={stats.hot} icon={Target} color="amber" trend="High Interest" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Funnel Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg mb-4 text-slate-700">Pipeline Distribution</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={funnelData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                    {funnelData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.name === 'Won' ? '#10b981' : entry.name === 'Lost' ? '#ef4444' : '#6366f1'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Insights */}
                <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-xl shadow-lg text-white">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-2xl">🤖</span>
                        <h3 className="font-bold text-lg">AI Daily Briefing</h3>
                    </div>
                    <div className="space-y-3">
                        {insights.length > 0 ? insights.map((insight, idx) => (
                            <div key={idx} className="bg-white/10 p-3 rounded-lg text-sm backdrop-blur-sm border border-white/10">
                                {insight.msg}
                            </div>
                        )) : (
                            <div className="text-indigo-200 text-sm">No critical alerts. You are all caught up!</div>
                        )}
                    </div>
                    <button className="w-full mt-6 py-2 bg-white text-indigo-700 font-bold rounded-lg hover:bg-indigo-50 transition-colors text-sm">
                        Generate New Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
