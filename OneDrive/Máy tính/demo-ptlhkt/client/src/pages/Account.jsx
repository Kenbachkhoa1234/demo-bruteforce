import { useAuth } from '../context/AuthContext';
import { User, ShieldCheck, Mail, Calendar, Key, CheckCircle, Activity, Globe, Edit3, Settings as SettingsIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export default function Account() {
  const { user } = useAuth();

  return (
    <motion.div 
      className="max-w-5xl mx-auto pt-4 relative z-10 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={cardVariants} className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3 tracking-tight">Dashboard</h1>
          <p className="text-slate-400 font-medium">Manage your profile preferences and security settings</p>
        </div>
        <div className="flex items-center gap-3 bg-emerald-500/10 text-emerald-400 px-5 py-2.5 rounded-xl border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.15)] backdrop-blur-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
          <span className="text-sm font-bold tracking-wide uppercase">Session Active</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div variants={cardVariants} className="lg:col-span-1 bg-[#0B0F19]/60 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[60px] rounded-full mix-blend-screen pointer-events-none transition-opacity duration-700 opacity-50 group-hover:opacity-100"></div>
          
          <div className="flex flex-col items-center text-center relative z-10">
            <div className="relative mb-6 group-hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-full p-[3px] relative z-10">
                <div className="w-full h-full bg-[#0B0F19] rounded-full flex items-center justify-center border-4 border-[#0B0F19]">
                  <span className="text-5xl font-black bg-gradient-to-br from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                    {user?.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-2.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-full border-[3px] border-[#0B0F19] transition-colors shadow-lg shadow-indigo-500/30 z-20">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">{user?.username}</h2>
            <div className="px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-8 flex items-center gap-1.5 shadow-inner">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified User
            </div>
            
            <div className="w-full grid grid-cols-2 gap-3 mb-8">
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-bold text-slate-300">Activity</span>
              </div>
              <Link to="/settings" className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer group/link">
                <SettingsIcon className="w-4 h-4 text-slate-400 group-hover/link:text-indigo-400 transition-colors" />
                <span className="text-sm font-bold text-slate-300 group-hover/link:text-white transition-colors">Settings</span>
              </Link>
            </div>
            
            <button className="w-full bg-white text-slate-900 font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 border border-transparent">
              Update Profile
            </button>
          </div>
        </motion.div>

        {/* Account Details */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={cardVariants} className="bg-[#0B0F19]/60 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <User className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Account Detail</h3>
            </div>
            
            <div className="space-y-6">
              <div className="relative pl-4 border-l-2 border-slate-800 hover:border-indigo-500 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">Username</p>
                <p className="text-slate-200 font-semibold text-lg">{user?.username}</p>
              </div>
              <div className="relative pl-4 border-l-2 border-slate-800 hover:border-indigo-500 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">Internal ID</p>
                <p className="text-slate-400 font-mono">#{user?.id?.toString().padStart(8, '0')}</p>
              </div>
              <div className="relative pl-4 border-l-2 border-slate-800 hover:border-indigo-500 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">Account Status</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  <p className="text-emerald-400 font-bold text-sm">Perfect Standing</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="bg-[#0B0F19]/60 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Security</h3>
            </div>
            
            <div className="space-y-6">
              <div className="relative pl-4 border-l-2 border-slate-800 hover:border-purple-500 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">Password</p>
                <div className="flex items-end justify-between">
                  <p className="text-slate-200 font-black tracking-[0.3em] text-lg mt-1 pt-1 opacity-70">••••••</p>
                  <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest bg-indigo-500/10 px-3 py-1.5 rounded-lg">Update</button>
                </div>
              </div>
              <div className="relative pl-4 border-l-2 border-slate-800 hover:border-purple-500 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">Auth Protocol</p>
                <p className="text-slate-200 font-semibold text-sm">JWT Bearer Implementation</p>
              </div>
              <div className="relative pl-4 border-l-2 border-slate-800 hover:border-purple-500 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">App Database</p>
                <div className="inline-flex mt-1">
                  <span className="bg-purple-500/10 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest">
                    SQLite Local Engine
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="md:col-span-2 bg-gradient-to-r from-[#0B0F19]/80 to-[#0F172A]/80 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-full bg-cyan-500/5 blur-[80px] rounded-full mix-blend-screen pointer-events-none"></div>
            
            <div className="flex items-center gap-5 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shadow-inner">
                <Globe className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight mb-1">Active Connection</h3>
                <p className="text-sm font-medium text-slate-400">Authenticated via Localhost Server Gateway</p>
              </div>
            </div>
            
            <div className="sm:text-right relative z-10 w-full sm:w-auto p-4 sm:p-0 bg-white/5 sm:bg-transparent rounded-xl sm:rounded-none">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1.5">Detected IPv4</p>
              <div className="flex items-center sm:justify-end gap-2 text-slate-200 font-mono font-semibold">
                127.0.0.1
                <div className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded text-xs font-sans tracking-wide">LOCAL</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Activity Logs Table */}
      <motion.div variants={cardVariants} className="mt-8 bg-[#0B0F19]/60 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-6 border-b border-white/10 gap-4">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight">System Events Logs</h2>
            <p className="text-sm font-medium text-slate-400 mt-1">Review your recent security events and API actions</p>
          </div>
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-sm font-bold border border-white/10 transition-colors">
            View All Logs
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] border-b border-white/5">
                <th className="pb-4 pl-4 font-bold">Event Type</th>
                <th className="pb-4 font-bold">Status</th>
                <th className="pb-4 font-bold">IP Address</th>
                <th className="pb-4 font-bold text-right pr-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="text-sm border-white/5">
              <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 pl-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">Successful Login</p>
                      <p className="text-xs text-slate-500">Authentication Service</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div> Valid
                  </span>
                </td>
                <td className="py-4 font-mono text-slate-400 text-xs">127.0.0.1</td>
                <td className="py-4 pr-4 text-right text-slate-500 font-medium text-xs">Just now</td>
              </tr>

              <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 pl-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                      <SettingsIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">Profile Updated</p>
                      <p className="text-xs text-slate-500">Account Preferences</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div> Tracked
                  </span>
                </td>
                <td className="py-4 font-mono text-slate-400 text-xs">192.168.1.100</td>
                <td className="py-4 pr-4 text-right text-slate-500 font-medium text-xs">2 hours ago</td>
              </tr>

              <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 pl-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 border border-red-500/20 group-hover:scale-110 transition-transform">
                      <Key className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">Failed Login Attempt</p>
                      <p className="text-xs text-slate-500">Brute Force Mitigation Triggered</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Blocked
                  </span>
                </td>
                <td className="py-4 font-mono text-slate-400 text-xs">84.120.45.9</td>
                <td className="py-4 pr-4 text-right text-slate-500 font-medium text-xs">1 day ago</td>
              </tr>

              <tr className="hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 pl-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">Account Created</p>
                      <p className="text-xs text-slate-500">New Registration</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div> Verified
                  </span>
                </td>
                <td className="py-4 font-mono text-slate-400 text-xs">127.0.0.1</td>
                <td className="py-4 pr-4 text-right text-slate-500 font-medium text-xs">3 days ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
