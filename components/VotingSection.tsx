import React, { useMemo } from 'react';
import type { CityVote } from '../types';
import Card, { CardHeader } from './Card';
import { VoteIcon } from './icons';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TURKISH_CITIES } from '../constants';

interface VotingSectionProps {
  votes: CityVote[];
  onVote: (cityName: string) => void;
  onRevertVote: () => void;
  canRevert: boolean;
}

const VotingSection: React.FC<VotingSectionProps> = ({ votes, onVote, onRevertVote, canRevert }) => {
    const sortedVotes = [...votes].sort((a, b) => b.votes - a.votes).slice(0, 10);
    const colors = ['#2dd4bf', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'];
    
    const votesMap = useMemo(() => 
        votes.reduce((acc, city) => {
            acc[city.name] = city.votes;
            return acc;
        }, {} as Record<string, number>), 
    [votes]);


  return (
    <Card>
      <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
        <CardHeader title="Gelecek Sene İçin Tahminler" subtitle="Oyunuzu vermek için bir şehir seçin" icon={<VoteIcon className="w-6 h-6" />} />
        <button
          onClick={onRevertVote}
          disabled={!canRevert}
          className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed h-fit"
        >
          Son Oyu Geri Al
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* City List for Voting */}
        <div className="w-full h-[450px] bg-gray-900 rounded-lg p-2">
            <div className="h-full overflow-y-auto pr-2 space-y-1">
                {TURKISH_CITIES.slice().sort((a, b) => a.localeCompare(b, 'tr')).map(cityName => (
                    <button
                        key={cityName}
                        onClick={() => onVote(cityName)}
                        className="w-full flex justify-between items-center text-left p-3 rounded-md bg-gray-800 hover:bg-teal-600 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        <span>{cityName}</span>
                        <span className="text-sm font-bold text-teal-300 bg-gray-700 px-2.5 py-1 rounded-full">
                            {votesMap[cityName] || 0}
                        </span>
                    </button>
                ))}
            </div>
        </div>

        {/* Bar Chart */}
        <div className="h-[450px] w-full">
            <h3 className="text-lg font-semibold text-white mb-2 text-center">En Çok Oy Alan 10 Şehir</h3>
            <ResponsiveContainer>
                <BarChart data={sortedVotes} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                        dataKey="name" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#9ca3af' }}
                        width={80}
                    />
                    <Tooltip 
                        cursor={{fill: 'rgba(255, 255, 255, 0.1)'}}
                        contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                        labelStyle={{ color: '#f9fafb' }}
                    />
                    <Bar dataKey="votes" barSize={20} radius={[0, 10, 10, 0]}>
                       {sortedVotes.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                       ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
};

export default VotingSection;