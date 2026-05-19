import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiHome, FiSettings, FiUser } from 'react-icons/fi';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="w-full bg-transparent pt-5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="shell-panel px-5 py-4 flex justify-between items-center">
        <Link to="/" className="text-lg md:text-xl font-display font-semibold text-[#151311] hover:opacity-90 transition flex items-center gap-3 tracking-[0.12em] uppercase">
          <span>FundRaise</span>
        </Link>
        
        <nav className="hidden md:flex space-x-6 text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#4d453f]">
          <Link to="/" className="hover:text-[#1f1a15] transition flex items-center gap-2">
            <FiHome /> Dashboard
          </Link>
          <Link to="/campaigns" className="hover:text-[#1f1a15] transition">
            Campaigns
          </Link>
          {user && (
            <>
              <Link to="/create-campaign" className="hover:text-[#1f1a15] transition">
                Create Campaign
              </Link>
              <Link to="/profile" className="hover:text-[#1f1a15] transition flex items-center gap-2">
                <FiUser /> Profile
              </Link>
              <Link to="/settings" className="hover:text-[#1f1a15] transition flex items-center gap-2">
                <FiSettings /> Settings
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="text-sm font-semibold text-[#2a2621]">{user.username}</span>
              <button
                onClick={handleLogout}
                className="btn-accent hover:opacity-95 px-4 py-2 rounded-lg transition flex items-center gap-2 text-white"
              >
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 btn-ghost hover:bg-white/70 rounded-lg transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 btn-accent hover:opacity-95 rounded-lg transition text-white"
              >
                Register
              </Link>
            </>
          )}
        </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
