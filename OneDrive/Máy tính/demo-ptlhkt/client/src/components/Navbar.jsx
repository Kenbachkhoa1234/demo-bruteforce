import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Home, LogIn } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/70 backdrop-blur-xl border-b border-white/[0.05] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Nexus</span>
            </Link>
          </div>
          <div className="flex space-x-2 items-center">
            <Link to="/" className="text-slate-400 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-white/5">
              Home
            </Link>
            {user ? (
              <>
                <Link to="/account" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/10">
                  <User className="w-4 h-4" />
                  My Account
                </Link>
                <div className="w-[1px] h-6 bg-slate-800 mx-1"></div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-rose-400 hover:text-rose-300 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-rose-500/10"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-2 text-slate-400 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-white/5">
                  Login
                </Link>
                <Link to="/register" className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:-translate-y-0.5 ml-2">
                  <LogIn className="w-4 h-4" />
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
