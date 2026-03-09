import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-[calc(100vh-20rem)] text-center px-4 relative z-10 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        className="w-24 h-24 bg-red-500/10 rounded-3xl flex items-center justify-center text-red-400 mb-8 border border-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.2)]"
      >
        <AlertCircle className="w-12 h-12" />
      </motion.div>
      
      <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-4 tracking-tighter">
        404
      </h1>
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Page not found</h2>
      
      <p className="text-slate-400 max-w-md mx-auto mb-10 text-lg">
        The page you are looking for doesn't exist or has been moved to another location.
      </p>
      
      <Link 
        to="/" 
        className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>
    </motion.div>
  );
}
