import React, { useState, useRef, useEffect } from 'react';
import { FiSearch, FiBell, FiChevronDown, FiSettings, FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // মেনুর বাইরে ক্লিক করলে যেন ড্রপডাউন বন্ধ হয়ে যায়
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 px-8 flex items-center justify-between">
      {/* Search Bar */}
      <div className="relative w-96 hidden md:block">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search for something..." 
          className="w-full bg-slate-50 border-none rounded-xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-red-600/10 transition-all outline-none"
        />
      </div>

      {/* Profile & Icons */}
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all">
          <FiBell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-600 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile Dropdown Container */}
        <div className="relative" ref={dropdownRef}>
          <div 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 pl-6 border-l border-slate-100 group cursor-pointer"
          >
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black text-slate-800 uppercase tracking-tight">Admin User</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Super Admin</p>
            </div>
            <img 
              src="https://i.pravatar.cc/150?img=12" 
              alt="Admin" 
              className={`w-10 h-10 rounded-full border-2 transition-all shadow-sm ${isProfileOpen ? 'border-red-600' : 'border-white'}`}
            />
            <FiChevronDown className={`text-slate-400 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </div>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-slate-50 py-2 animate-in fade-in zoom-in duration-200">
              <div className="px-4 py-3 border-b border-slate-50 mb-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Signed in as</p>
                <p className="text-xs font-bold text-slate-800 truncate">admin@twoinsoft.com</p>
              </div>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-red-600 transition-all">
                <FiUser className="text-lg" /> Profile Settings
              </button>
              
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-red-600 transition-all">
                <FiSettings className="text-lg" /> System Settings
              </button>

              <div className="h-px bg-slate-50 my-1"></div>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 transition-all">
                <FiLogOut className="text-lg" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;