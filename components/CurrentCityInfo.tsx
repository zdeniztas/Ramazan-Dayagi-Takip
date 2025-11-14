import React from 'react';
import type { CurrentCityInfo as CurrentCityInfoType } from '../types';
import Loader from './Loader';
import Card, { CardHeader } from './Card';
import { InfoIcon } from './icons';

interface CurrentCityInfoProps {
  info: CurrentCityInfoType | null;
  loading: boolean;
  error: string | null;
}

const CurrentCityInfo: React.FC<CurrentCityInfoProps> = ({ info, loading, error }) => {
  if (loading) {
    return <Loader message="Halka açık veriler analiz ediliyor..." />;
  }

  if (error) {
    return (
      <Card>
        <p className="text-red-400 text-center">{error}</p>
      </Card>
    );
  }

  if (!info) {
    return null;
  }

  return (
    <Card>
      <CardHeader title="En Son Tespit Edilen Olay" subtitle="Geçen Ramazan'daki halka açık verilere göre" icon={<InfoIcon className="w-6 h-6" />} />
      <div className="text-center bg-gray-900 p-6 rounded-lg mb-4 border border-gray-700">
        <p className="text-lg text-gray-400">Tespit Edilen Şehir</p>
        <h3 className="text-5xl font-extrabold text-teal-400 tracking-tight">{info.city}</h3>
      </div>
      <p className="text-gray-300 mb-4">{info.summary}</p>
      {info.sources.length > 0 && (
        <div>
          <h4 className="font-semibold text-white mb-2">Kaynaklar:</h4>
          <ul className="space-y-2 max-h-40 overflow-y-auto pr-2">
            {info.sources.map((source, index) => (
              <li key={index} className="truncate">
                <a
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-500 hover:text-teal-400 hover:underline transition-colors text-sm"
                  title={source.title}
                >
                  {source.title || source.uri}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default CurrentCityInfo;
