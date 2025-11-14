import React from 'react';
import type { Prediction } from '../types';
import Loader from './Loader';
import Card, { CardHeader } from './Card';
import { PredictIcon } from './icons';

interface PredictionSectionProps {
  prediction: Prediction | null;
  loading: boolean;
  error: string | null;
  onPredict: () => void;
}

const PredictionSection: React.FC<PredictionSectionProps> = ({ prediction, loading, error, onPredict }) => {
  return (
    <Card>
      <CardHeader title="Yapay Zeka Tahmini" subtitle="Gelecek yılın olay yerini tahmin etme" icon={<PredictIcon className="w-6 h-6" />} />
        
        {!prediction && !loading && (
            <div className="text-center">
                <p className="text-gray-400 mb-4">Geçmiş verilere ve güncel anket sonuçlarına dayalı bir yapay zeka tahmini oluşturmak için butona tıklayın.</p>
                <button
                    onClick={onPredict}
                    className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
                >
                    <PredictIcon className="w-5 h-5" />
                    Tahmin Oluştur
                </button>
            </div>
        )}

        {loading && <Loader message="Olasılıklar hesaplanıyor..." />}
        
        {error && !loading && <p className="text-red-400 text-center">{error}</p>}
        
        {prediction && !loading && (
            <div className="text-center">
                 <div className="bg-gray-900 p-6 rounded-lg mb-4 border border-gray-700">
                    <p className="text-lg text-gray-400">Tahmin Edilen Şehir</p>
                    <h3 className="text-5xl font-extrabold text-purple-400 tracking-tight">{prediction.city}</h3>
                </div>
                <p className="text-gray-300 italic">"{prediction.justification}"</p>
                 <button
                    onClick={onPredict}
                    className="mt-6 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                    Tekrar Oluştur
                </button>
            </div>
        )}
    </Card>
  );
};

export default PredictionSection;
