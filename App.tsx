
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PredictionForm from './components/PredictionForm';
import PredictionResult from './components/PredictionResult';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';
import { getHousePricePrediction } from './services/geminiService';
import type { HouseData, PredictionData } from './types';

const App: React.FC = () => {
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePrediction = useCallback(async (data: HouseData) => {
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const result = await getHousePricePrediction(data);
      setPrediction(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setPrediction(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (error) {
      return (
        <div className="w-full max-w-2xl">
          <ErrorDisplay message={error} />
           <div className="mt-6 text-center">
             <button
                onClick={handleReset}
                className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
            >
                Try Again
            </button>
           </div>
        </div>
      );
    }
    if (prediction) {
      return <PredictionResult data={prediction} onReset={handleReset} />;
    }
    return <PredictionForm onSubmit={handlePrediction} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
