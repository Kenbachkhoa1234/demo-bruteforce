import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Zap, Shield, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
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

export default function Home() {
  const { user } = useAuth();
  
  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center px-4 relative flex-1"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold mb-10 shadow-[0_4px_24px_-8px_rgba(255,255,255,0.1)] backdrop-blur-md">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        <span className="text-slate-300">Modern Architecture v2.0</span>
      </motion.div>
      
      <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 max-w-5xl leading-[1.1]">
        Build <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Extraordinary</span> Web Experiences
      </motion.h1>
      
      <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl leading-relaxed font-medium">
        The ultimate foundation featuring React Vite, utility-first styling, and a rock-solid SQLite backend—crafted for elegance and speed.
      </motion.p>
      
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 mb-24 z-10">
        {user ? (
          <Link to="/account" className="flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.25)] hover:bg-slate-50 hover:-translate-y-1 text-lg group">
            Enter Dashboard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <Link to="/login" className="flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.25)] hover:bg-slate-50 hover:-translate-y-1 text-lg group">
            Start Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
        <a href="#" className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-bold transition-all border border-white/10 hover:border-white/20 backdrop-blur-sm text-lg">
          Read the Docs
        </a>
      </motion.div>
      
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl z-10 mt-auto">
        <div className="bg-white/[0.03] border border-white/[0.08] p-8 rounded-[2rem] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-300 text-left hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] group hover:-translate-y-1">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
            <Zap className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Blazing Fast</h3>
          <p className="text-slate-400 leading-relaxed font-medium">Harness the power of Vite for near-instant hot module replacement and highly optimized production output.</p>
        </div>
        
        <div className="bg-white/[0.03] border border-white/[0.08] p-8 rounded-[2rem] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-300 text-left hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] group hover:-translate-y-1">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-300">
            <Shield className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Bulletproof</h3>
          <p className="text-slate-400 leading-relaxed font-medium">Enterprise-grade security featuring JSON Web Tokens and robust bcrypt password hashing out of the box.</p>
        </div>
        
        <div className="bg-white/[0.03] border border-white/[0.08] p-8 rounded-[2rem] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-300 text-left hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] group hover:-translate-y-1">
          <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-300">
            <Database className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Zero Config DB</h3>
          <p className="text-slate-400 leading-relaxed font-medium">Seamlessly integrated SQLite database offering lightweight, file-based storage with absolute zero setup.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
