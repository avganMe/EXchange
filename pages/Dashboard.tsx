import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import { MOCK_PORTFOLIO, MOCK_MARKET_DATA, MOCK_MARKET_TRENDS, COLORS } from '../constants';
import { MarketAsset, PortfolioAsset } from '../types';

const PortfolioCard: React.FC<{ portfolio: PortfolioAsset[] }> = ({ portfolio }) => (
  <div className="bg-[#0F3E7A] p-6 rounded-xl shadow-lg col-span-1 lg:col-span-2">
    <h2 className="text-xl font-semibold text-white mb-4">My Portfolio</h2>
    <div className="space-y-4">
      {portfolio.map(asset => (
        <div key={asset.symbol} className="flex items-center justify-between">
          <div className="flex items-center">
            <img src={asset.iconUrl} alt={asset.name} className="w-8 h-8 mr-3"/>
            <div>
              <p className="font-bold text-white">{asset.symbol}</p>
              <p className="text-sm text-gray-400">{asset.name}</p>
            </div>
          </div>
          <div>
            <p className="font-semibold text-white text-right">{asset.amount} {asset.symbol}</p>
            <p className="text-sm text-gray-400 text-right">${asset.valueUSD.toFixed(2)}</p>
          </div>
          <div className={`text-right w-16 font-semibold ${asset.change24h >= 0 ? 'text-[#28A745]' : 'text-[#DC3545]'}`}>
            {asset.change24h >= 0 ? '▲' : '▼'} {Math.abs(asset.change24h).toFixed(1)}%
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MarketChartCard: React.FC = () => (
  <div className="bg-[#0F3E7A] p-6 rounded-xl shadow-lg col-span-1 lg:col-span-3">
    <h2 className="text-xl font-semibold text-white mb-4">Portfolio Trend (6 Months)</h2>
    <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_MARKET_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={COLORS.textSecondary} strokeOpacity={0.2} />
                <XAxis dataKey="name" stroke={COLORS.textSecondary} />
                <YAxis stroke={COLORS.textSecondary} />
                <Tooltip 
                    contentStyle={{ 
                        backgroundColor: COLORS.cardBackground, 
                        borderColor: COLORS.neonBlue,
                        color: COLORS.textPrimary
                    }} 
                />
                <Line type="monotone" dataKey="value" stroke={COLORS.cyan} strokeWidth={2} dot={{ r: 4, fill: COLORS.cyan }} activeDot={{ r: 8 }} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  </div>
);

const MarketTrendsCard: React.FC<{ trends: MarketAsset[] }> = ({ trends }) => (
  <div className="bg-[#0F3E7A] p-6 rounded-xl shadow-lg col-span-1 lg:col-span-5">
    <h2 className="text-xl font-semibold text-white mb-4">Market Trends</h2>
    <div className="space-y-4">
      {trends.map(asset => (
        <div key={asset.symbol} className="flex items-center justify-between">
          <div className="flex items-center flex-1">
            <img src={asset.iconUrl} alt={asset.name} className="w-8 h-8 mr-4"/>
            <div>
              <p className="font-bold text-white">{asset.name}</p>
              <p className="text-sm text-gray-400">{asset.symbol}</p>
            </div>
          </div>
          <div className="text-right w-28">
            <p className="font-semibold text-white">${asset.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 4})}</p>
          </div>
          <div className={`text-right w-24 font-semibold ${asset.change24h >= 0 ? 'text-[#28A745]' : 'text-[#DC3545]'}`}>
            {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(1)}%
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioAsset[]>(MOCK_PORTFOLIO);
  const [marketTrends, setMarketTrends] = useState<MarketAsset[]>(MOCK_MARKET_TRENDS);
  
  const totalValue = portfolioData.reduce((acc, asset) => acc + asset.valueUSD, 0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update Market Trends
      setMarketTrends(currentTrends =>
        currentTrends.map(asset => {
          const fluctuation = (Math.random() - 0.5) * 0.02 * asset.price;
          const newPrice = asset.price + fluctuation;
          const changeFluctuation = (Math.random() - 0.5) * 0.2;
          const newChange24h = asset.change24h + changeFluctuation;
          
          return {
            ...asset,
            price: newPrice > 0 ? newPrice : asset.price,
            change24h: newChange24h,
          };
        })
      );

      // Update Portfolio Data
      setPortfolioData(currentPortfolio => 
        currentPortfolio.map(asset => {
          const currentPrice = asset.valueUSD / asset.amount;
          const fluctuation = (Math.random() - 0.5) * 0.02 * currentPrice;
          const newPrice = currentPrice + fluctuation;
          const newValueUSD = newPrice * asset.amount;

          const changeFluctuation = (Math.random() - 0.5) * 0.2;
          const newChange24h = asset.change24h + changeFluctuation;

          return {
            ...asset,
            valueUSD: newValueUSD > 0 ? newValueUSD : asset.valueUSD,
            change24h: newChange24h,
          };
        })
      );

    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="animate-fade-in">
      <Header title="Dashboard" subtitle={`Your total portfolio value is $${totalValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <MarketChartCard />
        <PortfolioCard portfolio={portfolioData} />
        <MarketTrendsCard trends={marketTrends} />
      </div>
    </div>
  );
};

export default Dashboard;