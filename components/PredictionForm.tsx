
import React, { useState, useCallback } from 'react';
import type { HouseData } from '../types';

interface PredictionFormProps {
  onSubmit: (data: HouseData) => void;
}

const InputField: React.FC<{ label: string; id: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void; type?: string; placeholder?: string; required?: boolean; pattern?: string, min?: string, max?: string}> = 
    ({ label, id, ...props }) => (
    <div className="w-full">
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {label}
        </label>
        <input
            id={id}
            name={id}
            className="block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            {...props}
        />
    </div>
);

const SelectField: React.FC<{ label: string; id: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void; children: React.ReactNode; required?: boolean;}> = 
    ({ label, id, ...props }) => (
    <div className="w-full">
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {label}
        </label>
        <select
            id={id}
            name={id}
            className="block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            {...props}
        />
    </div>
);

const PredictionForm: React.FC<PredictionFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<HouseData>({
    sqft: '1800',
    bedrooms: '3',
    bathrooms: '2',
    zipCode: '90210',
    yearBuilt: '2005',
    lotSize: '5000',
    propertyType: 'Single-Family',
  });

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  }, [onSubmit, formData]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Enter Property Details</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SelectField label="Property Type" id="propertyType" value={formData.propertyType} onChange={handleChange} required>
                    <option>Single-Family</option>
                    <option>Condo</option>
                    <option>Townhouse</option>
                    <option>Multi-Family</option>
                </SelectField>
                <InputField label="Zip Code" id="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="e.g., 90210" required pattern="\d{5}" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <InputField label="Living Area (Sq. Ft.)" id="sqft" value={formData.sqft} onChange={handleChange} type="number" placeholder="e.g., 1800" required min="100"/>
                <InputField label="Lot Size (Sq. Ft.)" id="lotSize" value={formData.lotSize} onChange={handleChange} type="number" placeholder="e.g., 5000" required min="100" />
            </div>
           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InputField label="Bedrooms" id="bedrooms" value={formData.bedrooms} onChange={handleChange} type="number" required min="1" max="20"/>
                <InputField label="Bathrooms" id="bathrooms" value={formData.bathrooms} onChange={handleChange} type="number" required min="1" max="20"/>
                <InputField label="Year Built" id="yearBuilt" value={formData.yearBuilt} onChange={handleChange} type="number" placeholder="e.g., 2005" required min="1800" max={new Date().getFullYear().toString()} />
            </div>
            
            <div className="pt-4">
                <button
                    type="submit"
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
                >
                    Predict Price
                </button>
            </div>
        </form>
    </div>
  );
};

export default PredictionForm;
