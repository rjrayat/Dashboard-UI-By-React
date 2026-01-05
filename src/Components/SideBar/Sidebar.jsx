import React from 'react';
import { Link, useLocation } from 'react-router';
import { FiGrid, FiUsers, FiBook, FiCreditCard, FiSettings } from 'react-icons/fi';
import { Home } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', icon: <FiGrid />, path: '/admin/dashboard' },
    { name: 'Home', icon: <Home />, path: '/admin/home' },
    
  ];

  return (
    <aside className="w-72 bg-slate-900 h-screen sticky top-0 p-6 flex flex-col border-r border-slate-800">
      <div className="mb-10 px-2">
        <h1 className="text-2xl font-black text-red-600 tracking-tighter uppercase">Twoinsoft</h1>
        <p className="text-[10px] text-slate-500 font-bold tracking-[0.3em] uppercase">Admin Panel</p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all group ${
                isActive 
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <span className={`text-lg ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-red-500'}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;