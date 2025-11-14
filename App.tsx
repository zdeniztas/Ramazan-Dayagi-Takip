import React, { useState, useEffect, useCallback } from 'react';
import VotingSection from './components/VotingSection';
import UserSubmissionSection from './components/UserSubmissionSection';
import type { CityVote, UserSubmission } from './types';
import { TURKISH_CITIES } from './constants';

const App: React.FC = () => {
  const [userSubmissions, setUserSubmissions] = useState<UserSubmission[]>(() => {
    try {
      const saved = window.localStorage.getItem('userSubmissions');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("localStorage'dan 'userSubmissions' verileri okunamadı", error);
      return [];
    }
  });

  const [votes, setVotes] = useState<CityVote[]>(() => {
    try {
        const savedVotes = window.localStorage.getItem('cityVotes');
        if (savedVotes) {
            const parsedVotes = JSON.parse(savedVotes);
            // Ensure all cities are present even if not in saved data
            const cityNames = new Set(parsedVotes.map((v: CityVote) => v.name));
            const allCities = [...parsedVotes];
            TURKISH_CITIES.forEach(name => {
                if (!cityNames.has(name)) {
                    allCities.push({ name, votes: 0 });
                }
            });
            return allCities;
        }
    } catch (error) {
        console.error("localStorage'dan 'cityVotes' verileri okunamadı", error);
    }
    // Default initial state
    return TURKISH_CITIES.map(name => ({ name, votes: 0 }));
  });
  
  const [voteHistory, setVoteHistory] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('voteHistory');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("localStorage'dan 'voteHistory' verileri okunamadı", error);
      return [];
    }
  });


  useEffect(() => {
    try {
      window.localStorage.setItem('userSubmissions', JSON.stringify(userSubmissions));
    } catch (error) {
      console.error("'userSubmissions' localStorage'a kaydedilemedi", error);
    }
  }, [userSubmissions]);

  useEffect(() => {
    try {
        window.localStorage.setItem('cityVotes', JSON.stringify(votes));
    } catch (error) {
        console.error("'cityVotes' localStorage'a kaydedilemedi", error);
    }
  }, [votes]);
  
  useEffect(() => {
    try {
      window.localStorage.setItem('voteHistory', JSON.stringify(voteHistory));
    } catch (error) {
      console.error("'voteHistory' localStorage'a kaydedilemedi", error);
    }
  }, [voteHistory]);

  const handleAddSubmission = useCallback((submission: UserSubmission) => {
    setUserSubmissions(prev => [...prev, submission]);
  }, []);

  const handleVote = (cityName: string) => {
    setVotes(currentVotes =>
      currentVotes.map(city =>
        city.name === cityName ? { ...city, votes: city.votes + 1 } : city
      )
    );
    setVoteHistory(prev => [...prev, cityName]);
  };
  
  const handleRevertVote = useCallback(() => {
    if (voteHistory.length === 0) return;

    const lastVotedCity = voteHistory[voteHistory.length - 1];

    setVotes(currentVotes =>
      currentVotes.map(city =>
        city.name === lastVotedCity ? { ...city, votes: Math.max(0, city.votes - 1) } : city
      )
    );

    setVoteHistory(prev => prev.slice(0, -1));
  }, [voteHistory]);


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        <header className="text-center py-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-purple-500">
              Ramazan Dayağı İstatistikleri
            </span>
          </h1>
          <p className="mt-2 text-lg text-gray-400">Topluluk tarafından gönderilen verilere dayalı istatistik platformu.</p>
        </header>
        
        <UserSubmissionSection submissions={userSubmissions} onAddSubmission={handleAddSubmission} />

        <VotingSection 
          votes={votes} 
          onVote={handleVote}
          onRevertVote={handleRevertVote}
          canRevert={voteHistory.length > 0} 
        />
        
        <footer className="text-center text-gray-500 text-sm py-4">
            <p>&copy; {new Date().getFullYear()} Sosyolojik Veri Analizi. Tüm veriler topluluk tarafından sağlanmaktadır.</p>
            <p className="mt-1">Not: Verileriniz tarayıcınızın yerel depolama alanında saklanır ve diğer kullanıcılarla paylaşılmaz.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;