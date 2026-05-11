import React from 'react';
import { useAuth } from '../../../customHooks/useAuth';
import NavbarMain from '../../navBar/NavbarMain';
  import { Outlet } from 'react-router-dom';

const AdminDashboardMain = () => {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      {/* Navbar */}
      <NavbarMain />
      
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800/50 backdrop-blur-xl border-r border-slate-700/50 p-6 space-y-4 min-h-screen">
          <h2 className="text-2xl font-bold text-white mb-8">Admin Panel</h2>
          <div className="text-white/80 space-y-2">
            <div className="p-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 cursor-pointer transition-all flex items-center gap-3">
              <span className="w-5 h-5 bg-cyan-400 rounded-sm"></span>
              Dashboard
            </div>
            <div className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 cursor-pointer transition-all flex items-center gap-3">
              <span className="w-5 h-5 bg-orange-400 rounded-sm"></span>
              Manage Users
            </div>
            <div className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 cursor-pointer transition-all flex items-center gap-3">
              <span className="w-5 h-5 bg-green-400 rounded-sm"></span>
              Manage Devices
            </div>
            <div className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 cursor-pointer transition-all flex items-center gap-3">
              <span className="w-5 h-5 bg-purple-400 rounded-sm"></span>
              Categories
            </div>
            <div className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 cursor-pointer transition-all flex items-center gap-3">
              <span className="w-5 h-5 bg-yellow-400 rounded-sm"></span>
              Settings
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-slate-400 mt-2">
              Welcome back, <span className="font-semibold text-white">{currentUser?.name || 'Admin'}</span>
            </p>
          </div>
          
          {/* Demo Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-cyan-400/50 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Users</p>
                  <p className="text-3xl font-bold text-white mt-2">124</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <span className="w-6 h-6 bg-green-400 rounded"></span>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-blue-400/50 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Devices</p>
                  <p className="text-3xl font-bold text-white mt-2">89</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <span className="w-6 h-6 bg-blue-400 rounded"></span>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-orange-400/50 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending Issues</p>
                  <p className="text-3xl font-bold text-white mt-2">12</p>
                </div>
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <span className="w-6 h-6 bg-orange-400 rounded"></span>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-purple-400/50 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Revenue</p>
                  <p className="text-3xl font-bold text-white mt-2">$45,230</p>
                </div>
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <span className="w-6 h-6 bg-purple-400 rounded"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Outlet for subroutes */}
          <div className="bg-slate-800/30 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/30 min-h-[400px]">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardMain;
