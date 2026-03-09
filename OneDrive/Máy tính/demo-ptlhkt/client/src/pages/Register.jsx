import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Lock, Loader2, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password.length < 3) {
      toast.error('Password must be at least 3 characters long');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        login(data.token, data.user);
        toast.success('Registration successful! Welcome aboard.');
        navigate('/account');
      } else {
        toast.error(data.message || 'Registration failed');
      }
    } catch (err) {
      toast.error('Could not connect to the server');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      className="flex justify-center items-center min-h-[calc(100vh-12rem)] relative z-10 w-full max-w-7xl mx-auto px-4"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="w-full max-w-[420px] bg-[#0F172A]/60 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
        
        {/* Animated Background Highlights */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-20"></div>
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none transition-opacity duration-500 opacity-50 group-focus-within:opacity-100"></div>

        <div className="text-center mb-10 relative z-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 flex items-center justify-center mx-auto mb-6 border border-white/5 shadow-inner"
          >
            <UserPlus className="w-8 h-8 text-emerald-400" />
          </motion.div>
          <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Create Account</h2>
          <p className="text-slate-400 font-medium">Join our platform in just a few seconds</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div className="group/input">
            <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1 transition-colors group-focus-within/input:text-emerald-400" htmlFor="username">Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within/input:text-emerald-400 transition-colors">
                <User className="h-5 w-5" />
              </div>
              <input
                id="username"
                type="text"
                autoFocus
                className="block w-full pl-12 pr-4 py-3.5 bg-[#0B0F19]/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-medium hover:bg-[#0B0F19]/80"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          
          <div className="group/input">
            <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1 transition-colors group-focus-within/input:text-emerald-400" htmlFor="password">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within/input:text-emerald-400 transition-colors">
                <Lock className="h-5 w-5" />
              </div>
              <input
                id="password"
                type="password"
                className="block w-full pl-12 pr-4 py-3.5 bg-[#0B0F19]/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-medium hover:bg-[#0B0F19]/80"
                placeholder="Minimum 3 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="group/input">
            <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1 transition-colors group-focus-within/input:text-emerald-400" htmlFor="confirmPassword">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within/input:text-emerald-400 transition-colors">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <input
                id="confirmPassword"
                type="password"
                className="block w-full pl-12 pr-4 py-3.5 bg-[#0B0F19]/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-medium hover:bg-[#0B0F19]/80"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center w-full py-4 px-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0F19] focus:ring-emerald-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-8 border border-white/10 group/btn backdrop-blur-sm"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <>
                Complete Registration
                <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
              </>
            )}
          </motion.button>
        </form>
        
        <div className="mt-8 text-center relative z-10">
          <p className="text-sm font-medium text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-white hover:text-emerald-400 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-emerald-400 after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
