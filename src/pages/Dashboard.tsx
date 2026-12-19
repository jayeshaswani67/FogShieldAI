
import { useCallback, useEffect, useState } from "react";
import type { ElementType } from "react";

import {
  Alert,
  Button,
  Card,
  Col,
  Progress,
  Row,
  Select,
  Spin,
  Tag,
  Tooltip,
} from "antd";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CloudFog,
  CloudSun,
  Compass,
  Droplets,
  Eye,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Thermometer,
  Wind,
  CheckCircle2,
} from "lucide-react";

import { getFogRisk } from "../services/api";
import type { FogShieldResponse } from "../types/weather";

const locations = [
  { label: "Jodhpur, Rajasthan", value: "26.2389,73.0243" },
  { label: "Jaipur, Rajasthan", value: "26.9124,75.7873" },
  { label: "Delhi, India", value: "28.6139,77.2090" },
  { label: "Mumbai, Maharashtra", value: "19.0760,72.8777" },
  { label: "Bengaluru, Karnataka", value: "12.9716,77.5946" },
  { label: "Chandigarh, India", value: "30.7333,76.7794" },
];

function weatherDescription(code: number) {
  if (code === 45 || code === 48) return "Foggy conditions";
  if (code >= 51 && code <= 67) return "Drizzle / Rain";
  if (code >= 71 && code <= 77) return "Snow conditions";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code >= 95) return "Thunderstorm";
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  return "Current weather";
}

function WeatherMetric({
  title,
  value,
  unit,
  icon: Icon,
  description,
  color,
}: {
  title: string;
  value: string;
  unit: string;
  icon: ElementType;
  description: string;
  color: string;
}) {
  return (
    <Card className="metric-card" bordered={false}>
      <div className="metric-top">
        <span className="metric-title">{title}</span>
        <span className="metric-icon" style={{ color }}>
          <Icon size={19} />
        </span>
      </div>

      <div className="metric-value">
        {value}
        <span>{unit}</span>
      </div>

      <div className="metric-description">{description}</div>
    </Card>
  );
}

export default function Dashboard() {
  const [location, setLocation] = useState("26.2389,73.0243");
  const [data, setData] = useState<FogShieldResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchWeather = useCallback(async () => {
    const [lat, lon] = location.split(",").map(Number);

    setLoading(true);
    setError("");

    try {
      const result = await getFogRisk(lat, lon);
      setData(result);
      setLastUpdated(new Date());
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "message" in err
          ? String(err.message)
          : "Unable to retrieve weather information.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }, [location]);

  useEffect(() => {
    void fetchWeather();
  }, [fetchWeather]);

  const riskColor =
    data?.risk.level === "HIGH"
      ? "#f87171"
      : data?.risk.level === "MODERATE"
        ? "#fbbf24"
        : "#34d399";

  const riskTagColor =
    data?.risk.level === "HIGH"
      ? "red"
      : data?.risk.level === "MODERATE"
        ? "orange"
        : "green";

  const selectedLocation =
    locations.find((item) => item.value === location)?.label ||
    "Selected location";

  return (
    <div className="dashboard-page">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            ENVIRONMENTAL INTELLIGENCE
          </div>

          <h1>Weather Overview</h1>

          <p>
            Monitor fog conditions and understand potential travel risks.
          </p>
        </div>

        <div className="heading-actions">
          <Select
            showSearch
            value={location}
            onChange={setLocation}
            options={locations}
            optionFilterProp="label"
            className="location-select"
            suffixIcon={<MapPin size={16} />}
          />

          <Button
            icon={<RefreshCw size={15} />}
            onClick={() => void fetchWeather()}
            loading={loading}
            className="refresh-button"
          >
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <Alert
          type="error"
          showIcon
          message="Weather service unavailable"
          description={error}
          action={
            <Button size="small" onClick={() => void fetchWeather()}>
              Retry
            </Button>
          }
          className="error-alert"
        />
      )}

      {loading && !data ? (
        <div className="loading-state">
          <Spin size="large" />
          <p>Analyzing current weather conditions...</p>
        </div>
      ) : data ? (
        <>
          <div className="location-info">
            <div className="location-name">
              <MapPin size={17} />
              <strong>{selectedLocation}</strong>
              <Tag color="blue">Weather station estimate</Tag>
            </div>

            <div className="update-time">
              {lastUpdated && (
                <>Last updated: {lastUpdated.toLocaleTimeString()}</>
              )}
            </div>
          </div>

          {/* Risk assessment */}
          <Row gutter={[18, 18]}>
            <Col xs={24} xl={15}>
              <Card className="risk-card" bordered={false}>
                <div className="risk-card-header">
                  <div>
                    <div className="card-eyebrow">
                      <Activity size={15} />
                      INTELLIGENT RISK ASSESSMENT
                    </div>

                    <h2>Fog Risk Assessment</h2>
                    <p>Current atmospheric condition analysis</p>
                  </div>

                  <Tag color={riskTagColor} className="risk-tag">
                    {data.risk.level} RISK
                  </Tag>
                </div>

                <div className="risk-main">
                  <div className="risk-gauge">
                    <Progress
                      type="dashboard"
                      percent={data.risk.score}
                      size={185}
                      strokeWidth={9}
                      strokeColor={riskColor}
                      trailColor="#e9edf2"
                      format={(percent) => (
                        <div className="gauge-content">
                          <strong>{percent}</strong>
                          <span>RISK SCORE</span>
                        </div>
                      )}
                    />
                  </div>

                  <div className="risk-description">
                    <h3>
                      {data.risk.level === "HIGH"
                        ? "Elevated fog risk detected"
                        : data.risk.level === "MODERATE"
                          ? "Moderate atmospheric risk"
                          : "Low fog risk detected"}
                    </h3>

                    <p>
                      {data.risk.level === "HIGH"
                        ? "Weather indicators suggest potentially hazardous visibility conditions. Consider delaying non-essential travel."
                        : data.risk.level === "MODERATE"
                          ? "Some atmospheric indicators suggest reduced visibility may be possible. Monitor conditions before departure."
                          : "Current indicators suggest relatively low fog-related risk. Continue monitoring changing weather conditions."}
                    </p>

                    <div className="risk-coordinates">
                      <Compass size={15} />
                      {data.location.latitude.toFixed(4)}°,{" "}
                      {data.location.longitude.toFixed(4)}°
                    </div>
                  </div>
                </div>

                <div className="risk-disclaimer">
                  <AlertTriangle size={15} />
                  Indicative weather-risk score, not a verified road safety
                  assessment.
                </div>
              </Card>
            </Col>

            <Col xs={24} xl={9}>
              <Card className="condition-card" bordered={false}>
                <div className="card-eyebrow">
                  CURRENT CONDITIONS
                </div>

                <div className="condition-icon">
                  <CloudSun size={39} />
                </div>

                <h2>
                  {weatherDescription(data.weather.weather_code)}
                </h2>

                <div className="temperature">
                  {Math.round(data.weather.temperature_2m)}°
                  <span>C</span>
                </div>

                <div className="condition-meta">
                  <span>
                    <Droplets size={16} />
                    {data.weather.relative_humidity_2m}% humidity
                  </span>

                  <span>
                    <Wind size={16} />
                    {data.weather.wind_speed_10m} km/h wind
                  </span>
                </div>
              </Card>
            </Col>
          </Row>

          {/* Weather metrics */}
          <div className="section-heading">
            <div>
              <h2>Weather Parameters</h2>
              <p>
                Live atmospheric indicators from the weather provider.
              </p>
            </div>

            <Tag color="cyan">LIVE DATA</Tag>
          </div>

          <Row gutter={[15, 15]}>
            <Col xs={12} md={6}>
              <WeatherMetric
                title="Visibility"
                value={
                  data.weather.visibility == null
                    ? "N/A"
                    : (data.weather.visibility / 1000).toFixed(1)
                }
                unit={data.weather.visibility == null ? "" : "km"}
                icon={Eye}
                description="Reported visibility"
                color="#60a5fa"
              />
            </Col>

            <Col xs={12} md={6}>
              <WeatherMetric
                title="Humidity"
                value={String(data.weather.relative_humidity_2m)}
                unit="%"
                icon={Droplets}
                description="Relative humidity"
                color="#38bdf8"
              />
            </Col>

            <Col xs={12} md={6}>
              <WeatherMetric
                title="Temperature"
                value={String(data.weather.temperature_2m)}
                unit="°C"
                icon={Thermometer}
                description="Air temperature"
                color="#fb923c"
              />
            </Col>

            <Col xs={12} md={6}>
              <WeatherMetric
                title="Wind Speed"
                value={String(data.weather.wind_speed_10m)}
                unit="km/h"
                icon={Wind}
                description="Current wind speed"
                color="#a78bfa"
              />
            </Col>
          </Row>

          {/* Risk analysis and recommendations */}
          <Row gutter={[18, 18]} className="bottom-section">
            <Col xs={24} lg={12}>
              <Card className="analysis-card" bordered={false}>
                <div className="section-card-heading">
                  <div className="section-icon purple">
                    <Activity size={18} />
                  </div>

                  <div>
                    <h3>Risk Indicators</h3>
                    <p>Factors contributing to the assessment</p>
                  </div>
                </div>

                {data.risk.reasons.length > 0 ? (
                  data.risk.reasons.map((reason, index) => (
                    <div className="analysis-item" key={index}>
                      <AlertTriangle size={16} />
                      <span>{reason}</span>
                    </div>
                  ))
                ) : (
                  <div className="analysis-item">
                    <CheckCircle2 size={16} />
                    <span>No major risk indicators detected.</span>
                  </div>
                )}

                <div className="analysis-item muted">
                  <ArrowUpRight size={16} />
                  <span>
                    Dew point spread:{" "}
                    {(
                      data.weather.temperature_2m -
                      data.weather.dew_point_2m
                    ).toFixed(1)}
                    °C
                  </span>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card className="recommendation-card" bordered={false}>
                <div className="section-card-heading">
                  <div className="section-icon green">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <h3>Safety Recommendations</h3>
                    <p>
                      Suggested precautions based on weather indicators
                    </p>
                  </div>
                </div>

                {data.risk.recommendations.map((item, index) => (
                  <div className="recommendation-item" key={index}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </div>
                ))}
              </Card>
            </Col>
          </Row>

          <div className="source-note">
            <span>DATA SOURCE: {data.source}</span>
            <span>{data.disclaimer}</span>
          </div>
        </>
      ) : (
        <div className="empty-state">
          <CloudFog size={40} />
          <h3>No weather information available</h3>
          <p>Check your API connection and try again.</p>

          <Button
            type="primary"
            onClick={() => void fetchWeather()}
          >
            Retry connection
          </Button>
        </div>
      )}
    </div>
  );
}
