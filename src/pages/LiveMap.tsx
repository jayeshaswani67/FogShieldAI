
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Col,
  Row,
  Spin,
  Tag,
  Tooltip,
} from "antd";
import {
  Activity,
  AlertTriangle,
  CloudFog,
  Droplets,
  Eye,
  MapPin,
  RefreshCw,
  Thermometer,
  Wind,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "../styles/LiveMap.css";

import { getFogRisk } from "../services/api";
import type { FogShieldResponse } from "../types/weather";

interface City {
  name: string;
  state: string;
  latitude: number;
  longitude: number;
}

interface CityWeather extends City {
  data?: FogShieldResponse;
  loading: boolean;
  error?: string;
}

const CITIES: City[] = [
  {
    name: "Jodhpur",
    state: "Rajasthan",
    latitude: 26.2389,
    longitude: 73.0243,
  },
  {
    name: "Jaipur",
    state: "Rajasthan",
    latitude: 26.9124,
    longitude: 75.7873,
  },
  {
    name: "Delhi",
    state: "Delhi",
    latitude: 28.6139,
    longitude: 77.209,
  },
  {
    name: "Mumbai",
    state: "Maharashtra",
    latitude: 19.076,
    longitude: 72.8777,
  },
  {
    name: "Bengaluru",
    state: "Karnataka",
    latitude: 12.9716,
    longitude: 77.5946,
  },
  {
    name: "Chandigarh",
    state: "Chandigarh",
    latitude: 30.7333,
    longitude: 76.7794,
  },
];

const getRiskColor = (level?: string) => {
  switch (level) {
    case "HIGH":
      return "#dc4545";
    case "MODERATE":
      return "#e9a23b";
    case "LOW":
      return "#079669";
    default:
      return "#94a3b8";
  }
};

function FitMap({ cities }: { cities: CityWeather[] }) {
  const map = useMap();

  useEffect(() => {
    const points = cities.map(
      (city) => [city.latitude, city.longitude] as [number, number]
    );

    if (points.length > 0) {
      map.fitBounds(points, { padding: [35, 35], maxZoom: 5 });
    }
  }, [cities, map]);

  return null;
}

export default function LiveMap() {
  const [cities, setCities] = useState<CityWeather[]>(
    CITIES.map((city) => ({ ...city, loading: true }))
  );

  const [selectedCity, setSelectedCity] = useState("Jaipur");
  const [refreshing, setRefreshing] = useState(false);

  const fetchAllCities = useCallback(async () => {
    setRefreshing(true);

    setCities((previous) =>
      previous.map((city) => ({
        ...city,
        loading: true,
        error: undefined,
      }))
    );

    const results = await Promise.all(
      CITIES.map(async (city): Promise<CityWeather> => {
        try {
          const data = await getFogRisk(
            city.latitude,
            city.longitude
          );

          return {
            ...city,
            data,
            loading: false,
          };
        } catch {
          return {
            ...city,
            loading: false,
            error: "Unable to fetch weather data",
          };
        }
      })
    );

    setCities(results);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    void fetchAllCities();
  }, [fetchAllCities]);

  const selected = cities.find(
    (city) => city.name === selectedCity
  );

  const available = cities.filter((city) => city.data);

  const highRisk = available.filter(
    (city) => city.data?.risk.level === "HIGH"
  ).length;

  const moderateRisk = available.filter(
    (city) => city.data?.risk.level === "MODERATE"
  ).length;

  const lowRisk = available.filter(
    (city) => city.data?.risk.level === "LOW"
  ).length;

  const selectedData = selected?.data;

  return (
    <div className="live-map-page">
      <div className="live-map-header">
        <div>
          <div className="live-map-eyebrow">
            <Activity size={15} />
            ENVIRONMENTAL MONITORING
          </div>

          <h1>Live Fog Map</h1>

          <p>
            Monitor fog-risk conditions across monitored Indian cities.
          </p>
        </div>

        <Button
          icon={<RefreshCw size={15} />}
          onClick={() => void fetchAllCities()}
          loading={refreshing}
          className="map-refresh-button"
        >
          Refresh Data
        </Button>
      </div>

      <Row gutter={[16, 16]} className="map-stat-row">
        <Col xs={24} sm={8}>
          <Card className="map-stat-card">
            <div className="map-stat-content">
              <div>
                <span className="map-stat-label">High Risk</span>
                <h2>{highRisk}</h2>
                <small>Monitored locations</small>
              </div>
              <div className="map-stat-icon red">
                <AlertTriangle size={21} />
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card className="map-stat-card">
            <div className="map-stat-content">
              <div>
                <span className="map-stat-label">Moderate Risk</span>
                <h2>{moderateRisk}</h2>
                <small>Monitored locations</small>
              </div>
              <div className="map-stat-icon amber">
                <CloudFog size={21} />
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card className="map-stat-card">
            <div className="map-stat-content">
              <div>
                <span className="map-stat-label">Low Risk</span>
                <h2>{lowRisk}</h2>
                <small>Monitored locations</small>
              </div>
              <div className="map-stat-icon green">
                <Activity size={21} />
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <div className="live-map-layout">
        <Card className="live-map-card">
          <div className="map-card-header">
            <div>
              <h3>Geographical Risk Overview</h3>
              <p>Live weather-based fog risk indicators</p>
            </div>

            <Tag color="success">Weather monitoring</Tag>
          </div>

          <div className="map-legend">
            <span>
              <i className="legend-dot green-dot" /> Low
            </span>
            <span>
              <i className="legend-dot amber-dot" /> Moderate
            </span>
            <span>
              <i className="legend-dot red-dot" /> High
            </span>
          </div>

          <div className="leaflet-map-wrapper">
            <MapContainer
              center={[22.5, 78.5]}
              zoom={5}
              scrollWheelZoom
              className="fog-leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <FitMap cities={cities} />

              {cities.map((city) => {
                const level = city.data?.risk.level;
                const color = getRiskColor(level);

                return (
                  <CircleMarker
                    key={city.name}
                    center={[city.latitude, city.longitude]}
                    radius={selectedCity === city.name ? 12 : 9}
                    pathOptions={{
                      color,
                      fillColor: color,
                      fillOpacity: 0.8,
                      weight: selectedCity === city.name ? 4 : 2,
                    }}
                    eventHandlers={{
                      click: () => setSelectedCity(city.name),
                    }}
                  >
                    <Popup>
                      <strong>{city.name}</strong>
                      <br />
                      {city.loading
                        ? "Loading weather..."
                        : city.data
                          ? `${city.data.risk.level} risk · Score ${city.data.risk.score}`
                          : "Weather data unavailable"}
                      <br />
                      <button
                        onClick={() => setSelectedCity(city.name)}
                      >
                        View location
                      </button>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>

          <div className="map-footnote">
            <Alert
              type="info"
              showIcon
              message="Risk indicators are estimates based on weather API data, not direct road-level visibility measurements."
            />
          </div>
        </Card>

        <div className="map-side-panel">
          <Card className="map-location-card">
            <div className="map-panel-heading">
              <div>
                <span className="map-panel-eyebrow">
                  SELECTED LOCATION
                </span>
                <h3>
                  <MapPin size={18} />
                  {selected?.name ?? "Loading..."}
                </h3>
                <p>{selected?.state ?? "India"}</p>
              </div>
            </div>

            {selected?.loading && (
              <div className="map-loading">
                <Spin />
                <span>Fetching weather conditions...</span>
              </div>
            )}

            {selected?.error && (
              <Alert
                type="warning"
                showIcon
                message={selected.error}
              />
            )}

            {selectedData && (
              <>
                <div className="selected-risk-box">
                  <div>
                    <span>Current fog risk</span>
                    <h2
                      style={{
                        color: getRiskColor(
                          selectedData.risk.level
                        ),
                      }}
                    >
                      {selectedData.risk.level}
                    </h2>
                  </div>

                  <div
                    className="selected-risk-score"
                    style={{
                      borderColor: getRiskColor(
                        selectedData.risk.level
                      ),
                    }}
                  >
                    {selectedData.risk.score}
                    <small>/100</small>
                  </div>
                </div>

                <div className="map-weather-metrics">
                  <div className="map-weather-metric">
                    <Eye size={17} />
                    <span>Visibility</span>
                    <strong>
                      {selectedData.weather.visibility != null
                        ? `${(
                            selectedData.weather.visibility / 1000
                          ).toFixed(1)} km`
                        : "Unavailable"}
                    </strong>
                  </div>

                  <div className="map-weather-metric">
                    <Droplets size={17} />
                    <span>Humidity</span>
                    <strong>
                      {selectedData.weather.relative_humidity_2m}%
                    </strong>
                  </div>

                  <div className="map-weather-metric">
                    <Thermometer size={17} />
                    <span>Temperature</span>
                    <strong>
                      {selectedData.weather.temperature_2m}°C
                    </strong>
                  </div>

                  <div className="map-weather-metric">
                    <Wind size={17} />
                    <span>Wind speed</span>
                    <strong>
                      {selectedData.weather.wind_speed_10m} km/h
                    </strong>
                  </div>
                </div>

                <div className="map-recommendations">
                  <h4>Safety recommendations</h4>

                  {selectedData.risk.recommendations.map(
                    (recommendation, index) => (
                      <div
                        className="map-recommendation"
                        key={index}
                      >
                        <span>✓</span>
                        {recommendation}
                      </div>
                    )
                  )}
                </div>
              </>
            )}
          </Card>

          <Card className="map-city-list-card">
            <div className="map-city-list-heading">
              <h3>Monitored Locations</h3>
              <span>{cities.length} cities</span>
            </div>

            {cities.map((city) => (
              <Tooltip
                title={city.error ?? city.name}
                key={city.name}
              >
                <button
                  className={`map-city-item ${
                    selectedCity === city.name ? "active" : ""
                  }`}
                  onClick={() => setSelectedCity(city.name)}
                >
                  <div className="map-city-marker">
                    <span
                      style={{
                        background: getRiskColor(
                          city.data?.risk.level
                        ),
                      }}
                    />
                    <div>
                      <strong>{city.name}</strong>
                      <small>{city.state}</small>
                    </div>
                  </div>

                  <div className="map-city-risk">
                    {city.loading ? (
                      <Spin size="small" />
                    ) : city.data ? (
                      <>
                        <strong
                          style={{
                            color: getRiskColor(
                              city.data.risk.level
                            ),
                          }}
                        >
                          {city.data.risk.level}
                        </strong>
                        <small>{city.data.risk.score}/100</small>
                      </>
                    ) : (
                      <small>Unavailable</small>
                    )}
                  </div>
                </button>
              </Tooltip>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
