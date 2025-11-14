
export interface CityVote {
  name: string;
  votes: number;
}

export interface UserSubmission {
  year: number;
  city: string;
}

// FIX: Add missing type definitions for CurrentCityInfo and Prediction.
export interface CurrentCityInfo {
  city: string;
  summary: string;
  sources: { uri: string; title: string; }[];
}

export interface Prediction {
  city: string;
  justification: string;
}
