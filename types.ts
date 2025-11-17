
export interface HouseData {
  sqft: string;
  bedrooms: string;
  bathrooms: string;
  zipCode: string;
  yearBuilt: string;
  lotSize: string;
  propertyType: 'Single-Family' | 'Condo' | 'Townhouse' | 'Multi-Family';
}

export interface PredictionData {
  predicted_price: number;
  price_range_low: number;
  price_range_high: number;
  reasoning: string;
}
