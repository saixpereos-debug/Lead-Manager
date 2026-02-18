import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Trello, TableProperties, Pickaxe, Settings } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/pipeline', icon: Trello, label: 'Pipeline' },
        { to: '/workbench', icon: TableProperties, label: 'Workbench' },
        { to: '/datamine', icon: Pickaxe, label: 'Data Mine' },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-50">
            <div className="p-5 border-b border-slate-700 flex items-center gap-3">
                <span className="text-2xl">🚀</span>
                <h1 className="font-bold text-lg tracking-wide">
                    Lead<span className="text-primary-light">Flow</span> AI
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                ? 'bg-slate-800 text-white border-l-4 border-primary'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 bg-slate-950">
                <div className="text-xs font-bold text-slate-500 mb-2">SYSTEM STATUS</div>
                <div className="flex items-center gap-2 text-emerald-500 text-sm">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    Local DB Active
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
