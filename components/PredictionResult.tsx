
import React from 'react';
import type { PredictionData } from '../types';

interface PredictionResultProps {
  data: PredictionData;
  onReset: () => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const PredictionResult: React.FC<PredictionResultProps> = ({ data, onReset }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-2xl transform transition-all duration-500 ease-in-out animate-fade-in">
        <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Predicted Market Value</h2>
            <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 py-2">
                {formatCurrency(data.predicted_price)}
            </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-6">
            <p className="text-center text-lg text-gray-700 dark:text-gray-200">
                Likely Range: <span className="font-semibold">{formatCurrency(data.price_range_low)}</span> to <span className="font-semibold">{formatCurrency(data.price_range_high)}</span>
            </p>
        </div>

        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white border-b-2 border-gray-200 dark:border-gray-600 pb-2">AI Analysis</h3>
            <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                {data.reasoning}
            </p>
        </div>

        <div className="mt-8 text-center">
            <button
                onClick={onReset}
                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-transform transform hover:scale-105 duration-300 ease-in-out"
            >
                Predict Another Property
            </button>
        </div>
    </div>
  );
};

export default PredictionResult;
