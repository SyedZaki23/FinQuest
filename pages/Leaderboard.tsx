import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Shield } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { MOCK_LEADERBOARD } from '../constants';
import { useGame } from '../contexts/GameContext';

const Leaderboard: React.FC = () => {
    const { progress } = useGame();
    // Sort logic would go here, assumes sorted for mock
    const data = MOCK_LEADERBOARD;

    return (
        <div className="min-h-screen bg-white pb-24 max-w-md mx-auto text-gray-900">
             <div className="bg-psx-600 pt-12 pb-8 px-6 text-center rounded-b-3xl shadow-lg mb-6">
                <h1 className="text-2xl font-bold text-white mb-2">{progress.currentLeague} League</h1>
                <p className="text-psx-100 text-sm">Top 3 advance to the next league!</p>
             </div>

             <div className="px-4 mb-8">
                 <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 h-64">
                    <h3 className="text-gray-500 font-bold text-xs uppercase mb-4">Weekly XP Distribution</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis dataKey="name" fontSize={10} tick={{fill: '#94a3b8'}} />
                            <YAxis fontSize={10} tick={{fill: '#94a3b8'}} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: '#1f2937' }}
                                cursor={{fill: 'transparent'}}
                            />
                            <Bar dataKey="xp" radius={[4, 4, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.isCurrentUser ? '#22c55e' : '#cbd5e1'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                 </div>
             </div>

             <div className="px-4 space-y-3">
                 {data.map((user, index) => (
                     <div 
                        key={user.id}
                        className={`flex items-center p-4 rounded-xl border ${
                            user.isCurrentUser ? 'border-psx-400 bg-psx-50' : 'border-transparent hover:bg-gray-50'
                        }`}
                     >
                        <div className="font-bold text-gray-400 w-8">{index + 1}</div>
                        <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-full mr-4 bg-gray-200" />
                        <div className="flex-1">
                            <h3 className={`font-bold ${user.isCurrentUser ? 'text-psx-700' : 'text-gray-700'}`}>
                                {user.name} {user.isCurrentUser && '(You)'}
                            </h3>
                        </div>
                        <div className="font-bold text-gray-600">{user.xp} XP</div>
                     </div>
                 ))}
             </div>

            <BottomNav />
        </div>
    );
};

export default Leaderboard;