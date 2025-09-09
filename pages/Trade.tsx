
import React, { useState } from 'react';
import Header from '../components/Header';
import { MOCK_PORTFOLIO } from '../constants';

const Trade: React.FC = () => {
  const [fromAmount, setFromAmount] = useState('1');
  const [toAmount, setToAmount] = useState('3500');
  const [fromToken, setFromToken] = useState('ETH');
  const [toToken, setToToken] = useState('USDC');

  return (
    <div className="max-w-md mx-auto">
      <Header title="Swap Tokens" subtitle="Securely trade assets across chains" />
      <div className="bg-[#0F3E7A] p-6 rounded-xl shadow-lg space-y-4">
        {/* From Input */}
        <div className="bg-[#0A2E5E] p-4 rounded-lg">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-gray-400">From</span>
            <span className="text-sm text-gray-400">Balance: 2.5</span>
          </div>
          <div className="flex justify-between items-center">
            <input 
              type="number"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="text-2xl bg-transparent text-white w-full focus:outline-none"
              placeholder="0.0"
            />
            <button className="flex items-center bg-[#007BFF] rounded-full px-3 py-1 text-white font-semibold">
              <img src={MOCK_PORTFOLIO.find(t => t.symbol === fromToken)?.iconUrl} className="w-6 h-6 mr-2" alt={fromToken} />
              {fromToken}
            </button>
          </div>
        </div>

        {/* Swap Icon */}
        <div className="flex justify-center -my-2">
            <button className="bg-[#0A2E5E] border-4 border-[#0F3E7A] p-2 rounded-full text-gray-300 hover:text-white hover:rotate-180 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </button>
        </div>
        
        {/* To Input */}
         <div className="bg-[#0A2E5E] p-4 rounded-lg">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-gray-400">To</span>
            <span className="text-sm text-gray-400">Balance: 1500</span>
          </div>
          <div className="flex justify-between items-center">
            <input 
              type="number"
              value={toAmount}
              readOnly
              className="text-2xl bg-transparent text-white w-full focus:outline-none"
              placeholder="0.0"
            />
            <button className="flex items-center bg-[#007BFF] rounded-full px-3 py-1 text-white font-semibold">
              <img src="https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/usdc.svg" className="w-6 h-6 mr-2" alt={toToken} />
              {toToken}
            </button>
          </div>
        </div>

        {/* Swap Button */}
        <button className="w-full bg-[#007BFF] text-white font-bold py-3 rounded-lg text-lg hover:bg-blue-500 transition-colors">
          Connect Wallet to Swap
        </button>
      </div>
    </div>
  );
};

export default Trade;
