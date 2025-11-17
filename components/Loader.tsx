
import React from 'react';

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
        <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-200">Analyzing Market Data...</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Our AI is crunching the numbers.</p>
    </div>
);

export default Loader;
