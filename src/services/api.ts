
import axios from "axios";
import type { FogShieldResponse } from "../types/weather";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 20000,
});

export async function getFogRisk(
  latitude: number,
  longitude: number
): Promise<FogShieldResponse> {
  const response = await api.get<FogShieldResponse>(
    "/api/weather",
    {
      params: {
        lat: latitude,
        lon: longitude,
      },
    }
  );

  return response.data;
}

export async function checkBackendHealth() {
  const response = await api.get("/api/health");
  return response.data;
}
