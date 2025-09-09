
import React from 'react';
import Header from '../components/Header';
import { MOCK_STAKING_POOLS } from '../constants';

const Staking: React.FC = () => {
  return (
    <div>
      <Header title="Staking Pools" subtitle="Earn rewards by securing networks" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MOCK_STAKING_POOLS.map(pool => (
          <div key={pool.id} className="bg-[#0F3E7A] rounded-xl shadow-lg p-6 flex flex-col justify-between hover:border-[#00C1D4] border-2 border-transparent transition-all duration-300">
            <div>
              <div className="flex items-center mb-4">
                <img src={pool.logo} alt={pool.name} className="w-10 h-10 mr-3" />
                <div>
                  <h3 className="text-xl font-bold text-white">{pool.name}</h3>
                  <p className="text-gray-400">{pool.asset}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">APY</span>
                  <span className="font-semibold text-[#00C1D4]">{pool.apy}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Staked</span>
                  <span className="font-semibold text-white">${(pool.totalStaked / 1_000_000).toFixed(2)}M</span>
                </div>
              </div>
            </div>
            <button className="mt-6 w-full bg-[#007BFF] text-white font-semibold py-2 rounded-lg hover:bg-blue-500 transition-colors">
              Stake Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Staking;
