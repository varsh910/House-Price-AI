
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full py-4 mt-8">
            <div className="container mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
                <p>Powered by Google Gemini API</p>
                <p>&copy; {new Date().getFullYear()} AI House Price Predictor. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
