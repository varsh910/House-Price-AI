
import { GoogleGenAI, Type } from "@google/genai";
import type { HouseData, PredictionData } from '../types';

const predictionSchema = {
  type: Type.OBJECT,
  properties: {
    predicted_price: {
      type: Type.NUMBER,
      description: "The most likely market value of the house in USD, as a single number without currency symbols or commas."
    },
    price_range_low: {
      type: Type.NUMBER,
      description: "The lower bound of the estimated price range in USD, as a single number."
    },
    price_range_high: {
      type: Type.NUMBER,
      description: "The upper bound of the estimated price range in USD, as a single number."
    },
    reasoning: {
      type: Type.STRING,
      description: "A concise, one-paragraph explanation of the factors influencing the prediction, such as location, size, and features, comparing it to the market."
    }
  },
  required: ['predicted_price', 'price_range_low', 'price_range_high', 'reasoning']
};


export const getHousePricePrediction = async (houseData: HouseData): Promise<PredictionData> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `
      Predict the market value for a house with the following features:
      - Property Type: ${houseData.propertyType}
      - Location (Zip Code): ${houseData.zipCode}
      - Square Footage: ${houseData.sqft} sq ft
      - Lot Size: ${houseData.lotSize} sq ft
      - Bedrooms: ${houseData.bedrooms}
      - Bathrooms: ${houseData.bathrooms}
      - Year Built: ${houseData.yearBuilt}
      
      Analyze these features in the context of the current real estate market for the given zip code.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: predictionSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const prediction = JSON.parse(jsonText) as PredictionData;
    return prediction;

  } catch (error) {
    console.error("Error fetching house price prediction:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get prediction from Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred while fetching the prediction.");
  }
};
