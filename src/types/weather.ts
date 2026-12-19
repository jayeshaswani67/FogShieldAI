
export interface WeatherData {
  temperature_2m: number;
  relative_humidity_2m: number;
  dew_point_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  visibility: number | null;
}

export interface FogRisk {
  score: number;
  level: "LOW" | "MODERATE" | "HIGH";
  reasons: string[];
  recommendations: string[];
}

export interface FogShieldResponse {
  location: {
    latitude: number;
    longitude: number;
  };
  weather: WeatherData;
  risk: FogRisk;
  source: string;
  disclaimer: string;
}
