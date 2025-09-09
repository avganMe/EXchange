import React, { useState } from 'react';
import Header from '../components/Header';

const TokenFactory: React.FC = () => {
  const [tokenStandard, setTokenStandard] = useState('ERC-20');
  const [features, setFeatures] = useState({
    burnable: false,
    mintable: false,
    pausable: false,
  });

  const handleFeatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFeatures({ ...features, [e.target.name]: e.target.checked });
  };

  const inputStyle = "w-full bg-[#0A2E5E] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00C1D4]";
  const checkboxLabelStyle = "flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-[#0A2E5E] transition-colors";
  const checkboxInputStyle = "h-5 w-5 rounded bg-[#0A2E5E] border-gray-500 text-[#00C1D4] focus:ring-[#00C1D4] focus:ring-offset-0 focus:ring-offset-transparent";

  return (
    <div className="max-w-2xl mx-auto">
      <Header title="Token Factory" subtitle="Create your own custom token in minutes" />
      <div className="bg-[#0F3E7A] p-8 rounded-xl shadow-lg">
        <form className="space-y-6">
          {/* Token Standard Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Token Standard</label>
            <div className="flex bg-[#0A2E5E] rounded-lg p-1">
              {['ERC-20', 'ERC-721', 'ERC-1155'].map(standard => (
                <button
                  type="button"
                  key={standard}
                  onClick={() => setTokenStandard(standard)}
                  className={`w-full py-2 rounded-md font-semibold transition-colors ${tokenStandard === standard ? 'bg-[#007BFF] text-white' : 'text-gray-300 hover:bg-gray-700'}`}
                >
                  {standard}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label htmlFor="tokenName" className="block text-sm font-medium text-gray-300 mb-2">Token Name</label>
            <input type="text" id="tokenName" className={inputStyle} placeholder={tokenStandard === 'ERC-20' ? "e.g., My Awesome Token" : "e.g., My Awesome NFT Collection"} />
          </div>
          <div>
            <label htmlFor="tokenSymbol" className="block text-sm font-medium text-gray-300 mb-2">Token Symbol</label>
            <input type="text" id="tokenSymbol" className={inputStyle} placeholder={tokenStandard === 'ERC-20' ? "e.g., MAT" : "e.g., MANFT"} />
          </div>

          {/* Conditional fields for ERC-20 */}
          {tokenStandard === 'ERC-20' && (
            <>
              <div>
                <label htmlFor="totalSupply" className="block text-sm font-medium text-gray-300 mb-2">Total Supply</label>
                <input type="number" id="totalSupply" className={inputStyle} placeholder="e.g., 1000000" />
              </div>
              <div>
                <label htmlFor="decimals" className="block text-sm font-medium text-gray-300 mb-2">Decimals</label>
                <input type="number" id="decimals" className={inputStyle} placeholder="e.g., 18" defaultValue={18} />
              </div>
            </>
          )}

          {/* Advanced Features */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Advanced Features</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border border-gray-600 rounded-lg p-2">
              <label className={checkboxLabelStyle}>
                <input type="checkbox" name="burnable" checked={features.burnable} onChange={handleFeatureChange} className={checkboxInputStyle} />
                <span>Burnable</span>
              </label>
              <label className={checkboxLabelStyle}>
                <input type="checkbox" name="mintable" checked={features.mintable} onChange={handleFeatureChange} className={checkboxInputStyle} />
                <span>Mintable</span>
              </label>
              <label className={checkboxLabelStyle}>
                <input type="checkbox" name="pausable" checked={features.pausable} onChange={handleFeatureChange} className={checkboxInputStyle} />
                <span>Pausable</span>
              </label>
            </div>
          </div>

          <div className="pt-4">
             <button type="submit" className="w-full bg-[#007BFF] text-white font-bold py-3 rounded-lg text-lg hover:bg-blue-500 transition-colors">
                Create Token
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TokenFactory;
