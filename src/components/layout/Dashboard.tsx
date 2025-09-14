
import React, { useState, useEffect } from 'react';
import { 
  useStockData, useMarketIndices, useCurrencyPairs, 
  mockStocks, mockIndices, mockCurrencies, mockNews,
  generatePriceHistory, formatNumber 
} from '@/utils/stocksApi';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { StockCard } from '@/components/stocks/StockCard';
import { StockChart } from '@/components/stocks/StockChart';
import { MarketOverview } from '@/components/markets/MarketOverview';
import { CurrencyExchange } from '@/components/currencies/CurrencyExchange';
import { NewsCard } from '@/components/news/NewsCard';
import { StatsCard } from '@/components/ui/StatsCard';
import { BarChart3, TrendingDown, TrendingUp, Wallet2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Dashboard() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedStock, setSelectedStock] = useState(mockStocks[0]);
  
  // Use our hooks to get real-time mock data
  const stocks = useStockData(mockStocks);
  const indices = useMarketIndices(mockIndices);
  const currencies = useCurrencyPairs(mockCurrencies);
  
  // Generate chart data for the selected stock
  const selectedStockHistory = generatePriceHistory(30, selectedStock.price, 2);
  
  // Generate chart data for stock cards
  const stocksWithHistory = stocks.map(stock => {
    return {
      ...stock,
      priceHistory: generatePriceHistory(30, stock.price, 2)
    };
  });
  
  // Calculate market statistics with live data
  const gainers = stocks.filter(stock => stock.changePercent > 0);
  const losers = stocks.filter(stock => stock.changePercent < 0);
  
  const topGainer = [...stocks].sort((a, b) => b.changePercent - a.changePercent)[0];
  const topLoser = [...stocks].sort((a, b) => a.changePercent - b.changePercent)[0];
  
  const totalMarketCap = stocks.reduce((sum, stock) => sum + stock.marketCap, 0);
  const totalVolume = stocks.reduce((sum, stock) => sum + stock.volume, 0);
  
  // Dynamic market stats that update with time
  const [marketStats, setMarketStats] = useState({
    marketCap: totalMarketCap,
    volume: totalVolume,
    marketCapTrend: 0.47,
    volumeTrend: 1.23
  });
  
  // Update market stats periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const marketCapChange = (Math.random() - 0.5) * 0.02; // ±1% change
      const volumeChange = (Math.random() - 0.5) * 0.05; // ±2.5% change
      
      setMarketStats(prev => ({
        marketCap: Math.max(prev.marketCap * (1 + marketCapChange), totalMarketCap * 0.95),
        volume: Math.max(prev.volume * (1 + volumeChange), totalVolume * 0.9),
        marketCapTrend: prev.marketCapTrend + (Math.random() - 0.5) * 0.1,
        volumeTrend: prev.volumeTrend + (Math.random() - 0.5) * 0.2
      }));
    }, 3000);
    
    return () => clearInterval(interval);
  }, [totalMarketCap, totalVolume]);
  
  const toggleSidebar = () => {
    setIsSidebarCollapsed(prev => !prev);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex">
        <Sidebar isCollapsed={isSidebarCollapsed} onToggle={toggleSidebar} />
        
        <main className="flex-1 transition-all duration-300">
          <div className="container max-w-full p-4 lg:p-6 animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Market Dashboard</h1>
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-slide-up" style={{ '--delay': '100ms' } as React.CSSProperties}>
              <StatsCard 
                title="Market Cap" 
                value={formatNumber(marketStats.marketCap)}
                trend={marketStats.marketCapTrend}
                icon={<Wallet2 />}
                className="bg-primary/5 transition-all duration-300"
              />
              <StatsCard 
                title="Trading Volume" 
                value={formatNumber(marketStats.volume)}
                trend={marketStats.volumeTrend}
                description="Today's volume"
                icon={<BarChart3 />}
                className="bg-primary/5 transition-all duration-300"
              />
              <StatsCard 
                title="Top Gainer" 
                value={topGainer?.symbol || 'N/A'}
                trend={topGainer?.changePercent || 0}
                trendLabel={topGainer?.name || ''}
                icon={<TrendingUp />}
                className="bg-success/5 transition-all duration-300 hover-scale"
              />
              <StatsCard 
                title="Top Loser" 
                value={topLoser?.symbol || 'N/A'}
                trend={topLoser?.changePercent || 0}
                trendLabel={topLoser?.name || ''}
                icon={<TrendingDown />}
                className="bg-danger/5 transition-all duration-300 hover-scale"
              />
            </div>
            
            {/* Main Content Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left column - Stock list */}
              <div className="lg:col-span-1 space-y-4 animate-fade-in" style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h2 className="text-xl font-semibold">Watchlist</h2>
                <div className="space-y-4">
                  {stocksWithHistory.slice(0, 5).map((stock, index) => (
                    <div 
                      key={stock.symbol}
                      className="animate-fade-in"
                      style={{ '--delay': `${300 + index * 100}ms` } as React.CSSProperties}
                    >
                      <StockCard
                        stock={stock} 
                        priceHistory={stock.priceHistory}
                        onClick={() => setSelectedStock(stock)}
                        className={cn(
                          "hover-scale", 
                          selectedStock.symbol === stock.symbol ? "ring-2 ring-primary shadow-lg" : ""
                        )}
                      />
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Middle column - Chart and news */}
              <div className="lg:col-span-2 space-y-4 animate-slide-up" style={{ '--delay': '300ms' } as React.CSSProperties}>
                <StockChart 
                  symbol={selectedStock.symbol} 
                  name={selectedStock.name} 
                  currentPrice={selectedStock.price}
                  volatility={2.5}
                />
                <NewsCard news={mockNews} className="mt-6" />
              </div>
              
              {/* Right column - Markets and currencies */}
              <div className="lg:col-span-1 space-y-4 animate-slide-up" style={{ '--delay': '400ms' } as React.CSSProperties}>
                <MarketOverview indices={indices} />
                <CurrencyExchange currencies={currencies} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
