import React, { useState, useMemo } from 'react';
import type { UserSubmission } from '../types';
import Card, { CardHeader } from './Card';
import { TURKISH_CITIES } from '../constants';
import { InfoIcon } from './icons'; // Reusing icon for visual consistency

interface UserSubmissionSectionProps {
  submissions: UserSubmission[];
  onAddSubmission: (submission: UserSubmission) => void;
}

const UserSubmissionSection: React.FC<UserSubmissionSectionProps> = ({ submissions, onAddSubmission }) => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear - 1);
  const [selectedCity, setSelectedCity] = useState(TURKISH_CITIES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCity && selectedYear) {
      onAddSubmission({ year: selectedYear, city: selectedCity });
    }
  };

  const groupedSubmissions = useMemo(() => {
    return submissions.reduce((acc, { year, city }) => {
      if (!acc[year]) {
        acc[year] = {};
      }
      if (!acc[year][city]) {
        acc[year][city] = 0;
      }
      acc[year][city]++;
      return acc;
    }, {} as Record<number, Record<string, number>>);
  }, [submissions]);
  
  const sortedYears = Object.keys(groupedSubmissions).sort((a,b) => Number(b) - Number(a));

  return (
    <Card>
      <CardHeader title="Geçmiş Yıl Bildirimleri" subtitle="Kullanıcılar tarafından girilen olay verileri" icon={<InfoIcon className="w-6 h-6" />} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Submission Form */}
        <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-2">Yeni Bilgi Ekle</h3>
            <form onSubmit={handleSubmit} className="space-y-4 bg-gray-900 p-4 rounded-lg">
                <div>
                    <label htmlFor="year-select" className="block text-sm font-medium text-gray-400 mb-1">Yıl</label>
                    <select
                        id="year-select"
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className="w-full bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-teal-500 focus:border-teal-500"
                    >
                        {Array.from({ length: 15 }, (_, i) => currentYear - i -1).map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="city-select" className="block text-sm font-medium text-gray-400 mb-1">Şehir</label>
                    <select
                        id="city-select"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-teal-500 focus:border-teal-500"
                    >
                        {TURKISH_CITIES.map(city => (
                            <option key={city} value={city}>{city}</option>
                        ))}
                    </select>
                </div>
                <button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    Gönder
                </button>
            </form>
        </div>

        {/* Display Submissions */}
        <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-2">Bildirilenler</h3>
            <div className="space-y-3 bg-gray-900 p-4 rounded-lg max-h-80 overflow-y-auto pr-2">
                {sortedYears.length > 0 ? (
                    sortedYears.map(year => (
                        <div key={year}>
                            <p className="font-bold text-teal-400">{year}</p>
                            <ul className="list-disc list-inside pl-2 text-gray-300">
                                {Object.entries(groupedSubmissions[Number(year)]).map(([city, count]) => (
                                    <li key={city}>
                                        {city}: <span className="font-semibold text-white">{count} bildirim</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 italic text-center">Henüz kullanıcı bildirimi yok.</p>
                )}
            </div>
        </div>
      </div>
    </Card>
  );
};

export default UserSubmissionSection;
