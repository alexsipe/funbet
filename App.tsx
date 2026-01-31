import React, { useState, useEffect } from 'react';
import { Selection, Bet, UserState, Match } from './types';
import MatchCard from './components/MatchCard';
import BetSlip from './components/BetSlip';
import HistoryModal from './components/HistoryModal';
import MatchDetailModal from './components/MatchDetailModal';
import DailyBonusModal from './components/DailyBonusModal';
import { Trophy, Wallet, User, Menu, Gamepad2, Calendar, RefreshCw, Radio, PlusCircle } from 'lucide-react';
import { fetchRealMatches } from './services/matchService';

type DateFilter = 'All' | 'Live' | 'Today' | 'Tomorrow' | 'Upcoming';

export default function App() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [selections, setSelections] = useState<Selection[]>([]);
  
  const [userState, setUserState] = useState<UserState>({
    balance: 500, // Initial balance set to 500
    openBets: [],
    history: [],
    dailyClaimedAmount: 0,
    lastClaimDate: ''
  });
  
  const [showHistory, setShowHistory] = useState(false);
  const [showDailyBonus, setShowDailyBonus] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [filterLeague, setFilterLeague] = useState<string>('All');
  const [filterDate, setFilterDate] = useState<DateFilter>('All');

  // Load Real Data
  const loadData = async () => {
    setLoading(true);
    const realMatches = await fetchRealMatches();
    setMatches(realMatches);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // Check for daily reset
    const today = new Date().toISOString().split('T')[0];
    if (userState.lastClaimDate !== today) {
        setUserState(prev => ({
            ...prev,
            dailyClaimedAmount: 0,
            lastClaimDate: today
        }));
    }
  }, []);

  // Check daily reset on every render/interaction potentially, but for now simple effect is enough or check on modal open
  const checkDailyReset = () => {
    const today = new Date().toISOString().split('T')[0];
    if (userState.lastClaimDate !== today) {
        setUserState(prev => ({
            ...prev,
            dailyClaimedAmount: 0,
            lastClaimDate: today
        }));
    }
  };

  // Helpers
  const handleToggleSelection = (selection: Selection) => {
    setSelections(prev => {
      const exists = prev.find(s => s.matchId === selection.matchId && s.outcomeId === selection.outcomeId);
      if (exists) {
        return prev.filter(s => !(s.matchId === selection.matchId && s.outcomeId === selection.outcomeId));
      } else {
        const others = prev.filter(s => !(s.matchId === selection.matchId && s.marketType === selection.marketType));
        return [...others, selection];
      }
    });
  };

  const handlePlaceBet = (stake: number, potentialReturn: number, isCombined: boolean) => {
    const newBet: Bet = {
      id: Math.random().toString(36).substr(2, 9),
      selections: isCombined ? [...selections] : [],
      stake,
      totalOdds: potentialReturn / stake,
      potentialReturn,
      status: 'pending',
      placedAt: new Date(),
      type: isCombined ? 'combined' : 'single',
    };
    
    if (!isCombined) {
      const singleBets: Bet[] = selections.map(s => ({
        id: Math.random().toString(36).substr(2, 9),
        selections: [s],
        stake: stake / selections.length,
        totalOdds: s.odds,
        potentialReturn: (stake / selections.length) * s.odds,
        status: 'pending',
        placedAt: new Date(),
        type: 'single'
      }));

      setUserState(prev => ({
        ...prev,
        balance: prev.balance - stake,
        history: [...prev.history, ...singleBets]
      }));
    } else {
       setUserState(prev => ({
        ...prev,
        balance: prev.balance - stake,
        history: [...prev.history, newBet]
      }));
    }
    setSelections([]);
  };

  const handleClaimDaily = (amount: number) => {
      const today = new Date().toISOString().split('T')[0];
      setUserState(prev => ({
          ...prev,
          balance: prev.balance + amount,
          dailyClaimedAmount: (prev.lastClaimDate === today ? prev.dailyClaimedAmount : 0) + amount,
          lastClaimDate: today
      }));
  };

  // Derive Leagues from fetched data
  const leagues = ['All', ...Array.from(new Set(matches.map(m => m.league)))];
  
  // Filter Logic
  const filteredMatches = matches.filter(match => {
    const matchesLeague = filterLeague === 'All' || match.league === filterLeague;
    
    let matchesDate = true;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const mDate = new Date(match.startTime);
    const mDateNormalized = new Date(mDate.getFullYear(), mDate.getMonth(), mDate.getDate());

    if (filterDate === 'Live') {
        matchesDate = match.status === 'LIVE' || match.status === 'HT';
    } else if (filterDate === 'Today') {
        matchesDate = mDateNormalized.getTime() === today.getTime();
    } else if (filterDate === 'Tomorrow') {
        matchesDate = mDateNormalized.getTime() === tomorrow.getTime();
    } else if (filterDate === 'Upcoming') {
        matchesDate = mDateNormalized.getTime() > tomorrow.getTime();
    }
    
    return matchesLeague && matchesDate;
  });

  return (
    <div className="min-h-screen font-sans text-gray-900 pb-32 md:pb-0">
      
      {/* Navbar - Glass Effect with Safe Area support */}
      <nav className="sticky top-0 z-40 glass border-b border-white/50 shadow-sm transition-all duration-300 pt-[env(safe-area-inset-top)]">
        <div className="container mx-auto px-4 h-16 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="md:hidden text-gray-600">
              <Menu size={24} />
            </div>
            <div className="flex items-center space-x-2 group cursor-pointer">
               <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 transform group-hover:rotate-6 transition-all duration-300">
                 <Gamepad2 size={22} />
               </div>
               <span className="text-xl font-extrabold text-blue-900 tracking-tight hidden sm:block">FUN<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">BET</span></span>
            </div>
            
            <div className="hidden md:flex space-x-2 ml-8 text-sm font-medium">
              <button className="text-blue-700 bg-blue-50/50 px-4 py-1.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors">Football</button>
            </div>
          </div>

          <div className="flex items-center space-x-3 md:space-x-4">
             {/* Wallet / Daily Bonus */}
             <div className="flex items-center bg-white/80 backdrop-blur-sm rounded-full pl-1 pr-1 py-1 border border-gray-200 shadow-sm group relative hover:shadow-md transition-shadow">
               <div className="bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-full w-7 h-7 flex items-center justify-center text-yellow-900 shadow-inner mr-2">
                 <Wallet size={14} />
               </div>
               <span className="font-bold text-gray-800 text-sm mr-2">{userState.balance.toFixed(2)}</span>
               <button 
                onClick={() => { checkDailyReset(); setShowDailyBonus(true); }}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-1 transition-all shadow-lg shadow-blue-500/30 hover:scale-105"
                title="Daily Refill"
               >
                 <PlusCircle size={16} />
               </button>
             </div>

             <button 
              onClick={() => setShowHistory(true)}
              className="w-9 h-9 flex items-center justify-center bg-white/80 hover:bg-white text-gray-600 hover:text-blue-600 rounded-full transition-all border border-gray-200 shadow-sm relative"
             >
               <User size={18} />
               {userState.history.length > 0 && (
                 <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
               )}
             </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Sidebar (Leagues) */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 space-y-4">
           <div className="glass-card rounded-2xl overflow-hidden sticky top-24">
             <div className="bg-white/50 p-4 border-b border-gray-100/50 font-bold text-gray-800 text-sm flex items-center">
               <Trophy size={16} className="mr-2 text-yellow-500" />
               Top Leagues
             </div>
             <ul className="p-2 space-y-1">
               {leagues.length > 1 ? leagues.map(league => (
                 <li key={league}>
                   <button 
                    onClick={() => setFilterLeague(league)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex justify-between items-center text-xs font-semibold
                      ${filterLeague === league 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                        : 'text-gray-600 hover:bg-white/60 hover:text-blue-600'}`}
                   >
                     {league}
                   </button>
                 </li>
               )) : (
                 <li className="px-4 py-4 text-gray-400 text-center text-xs">Loading leagues...</li>
               )}
             </ul>
           </div>
        </div>

        {/* Center Feed (Matches) */}
        <div className="col-span-1 md:col-span-6 lg:col-span-7">
           
           {/* Mobile League Filter */}
           <div className="md:hidden mb-6 overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide -mx-4 px-4">
              {leagues.map(league => (
                 <button 
                  key={league}
                  onClick={() => setFilterLeague(league)}
                  className={`inline-block mr-2 px-4 py-2 rounded-full text-xs font-bold border transition-all shadow-sm
                    ${filterLeague === league 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-blue-500/30' 
                      : 'bg-white/90 text-gray-600 border-transparent'}`}
                 >
                   {league}
                 </button>
              ))}
           </div>

           {/* Date/Type Filter Tabs */}
           <div className="mb-6 bg-white/60 p-1.5 rounded-2xl backdrop-blur-sm border border-white/50 flex text-sm shadow-sm overflow-x-auto">
             <button
                onClick={() => setFilterDate('Live')}
                className={`flex-1 py-2 rounded-xl font-bold transition-all flex items-center justify-center min-w-[80px]
                  ${filterDate === 'Live' 
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' 
                    : 'text-red-500 hover:bg-red-50/50'}`}
              >
                <Radio size={14} className={`mr-1.5 ${filterDate === 'Live' ? 'animate-pulse' : ''}`}/>
                Live
              </button>
             {(['All', 'Today', 'Tomorrow', 'Upcoming'] as DateFilter[]).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilterDate(filter)}
                  className={`flex-1 py-2 rounded-xl font-bold transition-all min-w-[80px] text-xs sm:text-sm
                    ${filterDate === filter 
                      ? 'bg-white text-blue-700 shadow-md' 
                      : 'text-gray-500 hover:bg-white/40'}`}
                >
                  {filter}
                </button>
             ))}
           </div>

           <div className="flex items-center justify-between mb-4 px-1">
             <h1 className="text-xl font-extrabold text-gray-800 tracking-tight flex items-center">
               {filterDate === 'All' ? 'Available Matches' : filterDate === 'Live' ? 'Live Now' : `${filterDate}'s Matches`}
             </h1>
             <button 
               onClick={loadData} 
               disabled={loading}
               className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors flex items-center disabled:opacity-50"
             >
               <RefreshCw size={12} className={`mr-1.5 ${loading ? 'animate-spin' : ''}`} />
               {loading ? 'Updating' : 'Refresh'}
             </button>
           </div>

           <div className="space-y-5">
             {loading && matches.length === 0 ? (
               <div className="p-12 text-center glass-card rounded-3xl">
                 <div className="inline-block w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                 <p className="text-gray-500 font-medium">Fetching latest match data...</p>
               </div>
             ) : filteredMatches.length === 0 ? (
               <div className="glass-card p-10 rounded-3xl text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="text-gray-400" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">No Matches Found</h3>
                  <p className="text-gray-500 text-sm mt-1">Try adjusting your filters.</p>
                  <button onClick={() => setFilterDate('All')} className="mt-4 text-blue-600 text-sm font-bold hover:underline">View all matches</button>
               </div>
             ) : (
               filteredMatches.map(match => (
                 <MatchCard 
                   key={match.id} 
                   match={match} 
                   selections={selections}
                   onToggleSelection={handleToggleSelection}
                   onOpenDetail={setSelectedMatch}
                 />
               ))
             )}
           </div>
        </div>

        {/* Right Sidebar (Bet Slip) */}
        <div className="hidden md:block md:col-span-4 lg:col-span-3">
           <div className="sticky top-24">
             <BetSlip 
               selections={selections} 
               balance={userState.balance}
               onRemoveSelection={handleToggleSelection}
               onPlaceBet={handlePlaceBet}
               onClear={() => setSelections([])}
             />
           </div>
        </div>

        {/* Mobile Sticky Bet Slip Wrapper */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 pointer-events-none z-50 pb-[env(safe-area-inset-bottom)]">
           <div className="pointer-events-auto px-4 pb-4">
             <BetSlip 
                selections={selections} 
                balance={userState.balance}
                onRemoveSelection={handleToggleSelection}
                onPlaceBet={handlePlaceBet}
                onClear={() => setSelections([])}
              />
           </div>
        </div>
      </div>

      <HistoryModal 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)} 
        history={userState.history} 
      />
      
      <MatchDetailModal
        isOpen={!!selectedMatch}
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
        selections={selections}
        onToggleSelection={handleToggleSelection}
      />

      <DailyBonusModal 
        isOpen={showDailyBonus}
        onClose={() => setShowDailyBonus(false)}
        onClaim={handleClaimDaily}
        claimedToday={userState.dailyClaimedAmount}
        maxDaily={100}
      />
    </div>
  );
}