import { ShieldCheck, BarChart2, Headphones, Gift, ShoppingCart, User, Menu, Home, FileText, PieChart, ArrowLeftRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="w-full bg-white px-6 py-5 flex items-center justify-between max-w-[1300px] mx-auto sticky top-0 z-50">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <div className="flex items-center gap-1.5">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 4.5L5.5 16.5H12.5L7.5 26.5L24.5 13.5H17.5L22.5 8.5L17.5 4.5Z" fill="black"/>
            </svg>
            <span className="text-2xl font-bold tracking-tight">Bitget</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#profile" className="text-black hover:opacity-70 transition-opacity">
            <User className="w-[26px] h-[26px] stroke-[1.5]" />
          </a>
          <a href="#cart" className="relative cursor-pointer hover:opacity-70 transition-opacity">
            <ShoppingCart className="w-[26px] h-[26px] stroke-[1.5]" />
            <span className="absolute -top-1.5 -right-2 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1300px] mx-auto px-6 pt-16 pb-24 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
        
        {/* Left Column */}
        <div className="flex-1 w-full flex flex-col items-start z-10 pt-4 lg:pt-10">
          <h1 className="text-[56px] sm:text-[72px] lg:text-[84px] leading-[1.05] font-bold tracking-[-0.03em] text-black">
            Trade Crypto.<br />Grow Your Wealth.
          </h1>
          
          <p className="mt-8 text-xl text-gray-700 max-w-md leading-relaxed">
            Trade 800+ cryptocurrencies on a secure platform.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href="#trade" 
              className="inline-flex items-center justify-center px-8 py-4 bg-[#0A3323] hover:bg-[#072418] text-white font-medium rounded-lg transition-colors text-lg"
            >
              Start Trading
            </a>
            <a 
              href="#markets" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white border border-gray-300 hover:border-black text-black font-medium rounded-lg transition-colors text-lg"
            >
              Explore Markets
            </a>
          </div>

          {/* Features Section */}
          <div id="features" className="mt-20 flex flex-wrap gap-x-12 gap-y-10">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <ShieldCheck className="w-9 h-9 stroke-[1.5]" />
              </div>
              <span className="text-[15px] font-medium text-black">Secure</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <BarChart2 className="w-9 h-9 stroke-[1.5] rotate-90" />
              </div>
              <span className="text-[15px] font-medium text-black">Advanced Tools</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <Headphones className="w-9 h-9 stroke-[1.5]" />
              </div>
              <span className="text-[15px] font-medium text-black">24/7 Support</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <Gift className="w-9 h-9 stroke-[1.5]" />
              </div>
              <span className="text-[15px] font-medium text-black">Rewards</span>
            </div>
          </div>
        </div>

        {/* Right Column / Mockup */}
        <div className="w-full lg:w-[480px] flex justify-center lg:justify-end items-center relative">
          
          {/* Subtle background blob */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[120%] h-[110%] bg-[#FFF9F2] rounded-l-full -z-10 hidden lg:block"></div>

          {/* Phone container */}
          <div className="w-[320px] h-[640px] bg-black rounded-[44px] p-2.5 shadow-2xl z-10 border-4 border-[#111] relative ring-1 ring-gray-200">
            {/* Notch */}
            <div className="absolute top-2 inset-x-0 h-6 flex justify-center z-20">
              <div className="w-36 h-6 bg-black rounded-b-3xl"></div>
            </div>

            {/* Screen */}
            <div className="w-full h-full bg-[#0D1117] rounded-[34px] overflow-hidden flex flex-col text-white relative">
              
              {/* App Nav */}
              <div className="flex justify-between items-center px-5 pt-10">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center justify-center text-white">
                    <svg width="16" height="16" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.5 4.5L5.5 16.5H12.5L7.5 26.5L24.5 13.5H17.5L22.5 8.5L17.5 4.5Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <span className="font-bold text-[15px] tracking-wide">Bitget</span>
                </div>
                <Menu className="w-[22px] h-[22px] text-white" />
              </div>

              {/* Balance section */}
              <div className="px-5 mt-6">
                <div className="text-white/70 text-[13px] flex justify-between items-center">
                  Total Asset Value (USDT)
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                </div>
                <div className="text-[34px] font-bold mt-1 tracking-tight">28,560.50</div>
                <div className="text-white/60 text-[12px] mt-1 flex items-center gap-2">
                  ≈ $28,560.50 <span className="text-[#00C087]">+3.21%</span>
                </div>
              </div>

              {/* Chart */}
              <div className="h-44 mt-4 relative w-full pr-2 pl-4">
                <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
                  {/* Subtle jagged line representing chart */}
                  <polyline points="0,35 10,28 15,31 22,25 28,29 35,22 45,26 55,18 62,24 70,14 78,19 85,10 92,15 100,5" fill="none" stroke="#00C087" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
              </div>

              {/* Timeline */}
              <div className="flex justify-between items-center px-5 mt-3 text-[11px] text-white/50 font-medium">
                <span className="bg-white/10 text-white px-2 py-0.5 rounded">1D</span>
                <span>7D</span>
                <span>30D</span>
                <span>90D</span>
                <span>1Y</span>
                <span>All</span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 px-5 mt-8">
                <button className="flex-1 bg-[#00C087] hover:bg-[#00A775] text-black font-semibold py-3 rounded-lg transition-colors">
                  Buy
                </button>
                <button className="flex-1 bg-[#2A2D35] hover:bg-[#353943] text-white font-semibold py-3 rounded-lg transition-colors">
                  Sell
                </button>
              </div>

              <div className="flex-grow"></div>

              {/* Bottom Nav App */}
              <div className="flex items-center justify-between px-6 py-4 pb-7 border-t border-white/10 mt-6 relative z-10">
                <div className="flex flex-col items-center gap-1.5 opacity-100 cursor-pointer">
                  <Home className="w-5 h-5 text-white" />
                  <span className="text-[10px] text-white font-bold">Home</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white cursor-pointer transition-colors">
                  <BarChart2 className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Markets</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white cursor-pointer transition-colors">
                  <ArrowLeftRight className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Trade</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white cursor-pointer transition-colors">
                  <FileText className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Futures</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white cursor-pointer transition-colors">
                  <PieChart className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Assets</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
