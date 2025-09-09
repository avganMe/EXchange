
import React from 'react';
import { NavLink } from 'react-router-dom';
import { NavItem } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import AIIcon from './icons/AIIcon';
import TradeIcon from './icons/TradeIcon';
import StakingIcon from './icons/StakingIcon';
import TokenFactoryIcon from './icons/TokenFactoryIcon';
import { COLORS } from '../constants';

const NAV_ITEMS: NavItem[] = [
  { path: '/dashboard', name: 'Dashboard', icon: <DashboardIcon className="w-5 h-5" /> },
  { path: '/ai-assistant', name: 'AI Assistant', icon: <AIIcon className="w-5 h-5" /> },
  { path: '/trade', name: 'Trade', icon: <TradeIcon className="w-5 h-5" /> },
  { path: '/staking', name: 'Staking', icon: <StakingIcon className="w-5 h-5" /> },
  { path: '/token-factory', name: 'Token Factory', icon: <TokenFactoryIcon className="w-5 h-5" /> },
];

const Sidebar: React.FC = () => {
  const activeLinkStyle = {
    backgroundColor: COLORS.neonBlue,
    color: 'white',
  };

  return (
    <aside className="w-64 bg-[#0F3E7A] flex-shrink-0 p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center space-x-2 p-3 mb-8">
          <svg className="w-8 h-8 text-[#00C1D4]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.08V14h-2v-2h2v-1.08c0-1.71 1.02-2.92 2.92-2.92.8 0 1.5.06 1.7.09v1.8h-1.08c-.85 0-1.02.4-1.02 1v1.11h2l-.28 2h-1.72V16.08H11z"/>
          </svg>
          <h1 className="text-xl font-bold text-white">DeFiAI</h1>
        </div>
        <nav className="flex flex-col space-y-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex items-center space-x-3 px-4 py-2 rounded-lg text-gray-300 hover:bg-[#007BFF] hover:text-white transition-colors duration-200"
              style={({ isActive }) => (isActive ? activeLinkStyle : {})}
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-4 text-center text-gray-400 text-xs">
        <p>&copy; 2024 DeFiAI Exchange</p>
        <p>Built with open-source tools.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
