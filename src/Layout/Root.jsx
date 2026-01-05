import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from '../Components/SideBar/Sidebar';
import Navbar from '../Components/Header/Navbar';


const Root = () => {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar - Fixed for Desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        
        {/* Dynamic Pages Load Here */}
        <main className="p-8">
          <div className="max-w-400 mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Root;