import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiList, FiPlusCircle, FiUser, FiCreditCard, FiSettings } from 'react-icons/fi';

const Sidebar = ({ className = '' }) => {
  return (
    <aside className={`hidden md:flex flex-col w-64 h-screen p-6 ${className}`}>
      <div className="shell-panel flex-1 p-5 flex flex-col">
      <div className="mb-8 flex items-center gap-3 border-b border-black/10 pb-4">
        <div className="w-10 h-10 rounded-full bg-[#141414] text-white flex items-center justify-center text-sm font-bold">FR</div>
        <div>
          <h2 className="text-base font-display font-semibold tracking-[0.12em] text-[#171513] uppercase">FundRaise</h2>
          <p className="text-xs text-[#6c6259]">Give. Share. Change.</p>
        </div>
      </div>

      <nav className="flex-1">
        <ul className="space-y-2">
          <li>
            <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 text-[#2f2923] transition">
              <FiHome /> <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/campaigns" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 text-[#2f2923] transition">
              <FiList /> <span>Campaigns</span>
            </Link>
          </li>
          <li>
            <Link to="/create-campaign" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 text-[#2f2923] transition">
              <FiPlusCircle /> <span>Create</span>
            </Link>
          </li>
          <li>
            <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 text-[#2f2923] transition">
              <FiUser /> <span>Profile</span>
            </Link>
          </li>
          <li>
            <Link to="/payments" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 text-[#2f2923] transition">
              <FiCreditCard /> <span>Payments</span>
            </Link>
          </li>
          <li>
            <Link to="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 text-[#2f2923] transition">
              <FiSettings /> <span>Settings</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mt-6 text-xs text-[#6c6259] border-t border-black/10 pt-4">
        <p>Tips: Use the Create button to start a campaign.</p>
      </div>
      </div>
    </aside>
  );
};

export default Sidebar;
