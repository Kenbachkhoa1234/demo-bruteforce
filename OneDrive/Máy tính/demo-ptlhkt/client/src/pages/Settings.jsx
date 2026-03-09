import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Settings as SettingsIcon, Bell, Lock, Shield, User, Globe, Palette, ChevronLeft, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    updates: true,
    security: true
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  const tabs = [
    { id: 'general', label: 'General', icon: User },
    { id: 'security', label: 'Security & Privacy', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette }
  ];

  return (
    <motion.div 
      className="max-w-6xl mx-auto pt-4 relative z-10 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link to="/account" className="text-slate-400 hover:text-white transition-colors p-1.5 -ml-1.5 rounded-lg hover:bg-white/5">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <SettingsIcon className="w-8 h-8 text-indigo-400" />
              Settings
            </h1>
          </div>
          <p className="text-slate-400 font-medium pl-10">Manage your account configurations and preferences</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] active:scale-95"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation */}
        <motion.div variants={itemVariants} className="lg:col-span-3 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-inner' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Settings Content Area */}
        <motion.div variants={itemVariants} className="lg:col-span-9">
          <div className="bg-[#0B0F19]/60 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] relative overflow-hidden h-full min-h-[500px]">
            {/* Tab: General */}
            {activeTab === 'general' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">General Profile Information</h2>
                
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Display Name</label>
                    <input 
                      type="text" 
                      defaultValue="Admin User"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Email Address</label>
                    <div className="flex gap-4">
                      <input 
                        type="email" 
                        defaultValue="admin@example.com"
                        disabled
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed"
                      />
                      <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-xl font-medium transition-colors">
                        Change
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Bio / Description</label>
                    <textarea 
                      rows={4}
                      placeholder="Write something about yourself..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-sm text-slate-400 mb-4">Timezone preference for displaying logs and data.</p>
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 max-w-sm">
                      <Globe className="w-5 h-5 text-indigo-400" />
                      <select className="bg-transparent text-white outline-none w-full appearance-none cursor-pointer">
                        <option value="sg">Asia/Singapore (GMT+8)</option>
                        <option value="ny">America/New_York (GMT-5)</option>
                        <option value="ln">Europe/London (GMT+0)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab: Notifications */}
            {activeTab === 'notifications' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Notification Preferences</h2>
                
                <div className="space-y-6">
                  {/* Toggle Component Mapping */}
                  {[
                    { id: 'email', title: 'Email Notifications', desc: 'Receive daily summaries and important updates via email.' },
                    { id: 'push', title: 'Push Notifications', desc: 'Receive real-time alerts on your connected devices.' },
                    { id: 'updates', title: 'Product Updates', desc: 'Get notified about new features and platform improvements.' },
                    { id: 'security', title: 'Security Alerts', desc: 'Critical alerts recommending password changes or notifying of new logins.', critical: true }
                  ].map((item) => (
                    <div key={item.id} className="flex items-start justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                      <div className="pr-8">
                        <h3 className={`font-bold mb-1 ${item.critical ? 'text-red-400' : 'text-slate-200'}`}>
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                      </div>
                      
                      {/* Custom Toggle Switch */}
                      <button 
                        onClick={() => setNotifications(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0B0F19] ${notifications[item.id] ? (item.critical ? 'bg-red-500' : 'bg-indigo-500') : 'bg-slate-700'}`}
                        role="switch"
                        aria-checked={notifications[item.id]}
                      >
                        <span className="sr-only">Use setting</span>
                        <span className={`pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${notifications[item.id] ? 'translate-x-5' : 'translate-x-0'}`}></span>
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Fillers for other tabs */}
            {(activeTab === 'security' || activeTab === 'appearance') && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col items-center justify-center h-[400px] text-center"
              >
                <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 border border-indigo-500/20">
                  {activeTab === 'security' ? <Lock className="w-8 h-8" /> : <Palette className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Coming Soon</h3>
                <p className="text-slate-400 max-w-sm">This settings pane is currently under development and will be available in the next release.</p>
              </motion.div>
            )}

          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
