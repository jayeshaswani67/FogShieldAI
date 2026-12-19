
import { useCallback, useEffect, useState } from "react";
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
} from "antd";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  CloudFog,
  Droplets,
  Eye,
  Gauge,
  RefreshCw,
  ShieldCheck,
  Thermometer,
  Wind,
} from "lucide-react";

import { getFogRisk } from "../services/api";
import type { FogShieldResponse } from "../types/weather";
import "../styles/AnalysisAlerts.css";

const locations = [
  { label: "Jodhpur, Rajasthan", value: "26.2389,73.0243" },
  { label: "Jaipur, Rajasthan", value: "26.9124,75.7873" },
  { label: "Delhi, India", value: "28.6139,77.2090" },
  { label: "Mumbai, Maharashtra", value: "19.0760,72.8777" },
  { label: "Bengaluru, Karnataka", value: "12.9716,77.5946" },
  { label: "Chandigarh, India", value: "30.7333,76.7794" },
];

function getRiskColor(level: string) {
  if (level === "HIGH") return "#dc4545";
  if (level === "MODERATE") return "#e9a23b";
  return "#079669";
}

export default function RiskAnalysis() {
  const [location, setLocation] = useState("26.2389,73.0243");
  const [data, setData] = useState<FogShieldResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchAnalysis = useCallback(async () => {
    const [lat, lon] = location.split(",").map(Number);

    setLoading(true);
    setError("");

    try {
      const result = await getFogRisk(lat, lon);
      setData(result);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to retrieve risk analysis."
      );
    } finally {
      setLoading(false);
    }
  }, [location]);

  useEffect(() => {
    void fetchAnalysis();
  }, [fetchAnalysis]);

  const selectedLocation =
    locations.find((item) => item.value === location)?.label ??
    "Selected location";

  const riskColor = data
    ? getRiskColor(data.risk.level)
    : "#079669";

  const visibility = data?.weather.visibility;
  const dewSpread = data
    ? data.weather.temperature_2m - data.weather.dew_point_2m
    : null;

  return (
    <div className="analysis-alerts-page">
      <div className="aa-page-header">
        <div>
          <div className="aa-eyebrow">
            <Activity size={15} />
            ENVIRONMENTAL INTELLIGENCE
          </div>
          <h1>Risk Analysis</h1>
          <p>
            Understand atmospheric conditions and the factors influencing fog risk.
          </p>
        </div>

        <div className="aa-header-actions">
          <Select
            showSearch
            value={location}
            onChange={setLocation}
            options={locations}
            optionFilterProp="label"
            className="aa-location-select"
          />
          <Button
            icon={<RefreshCw size={15} />}
            loading={loading}
            onClick={() => void fetchAnalysis()}
          >
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <Alert
          type="error"
          showIcon
          message="Analysis service unavailable"
          description={error}
          action={
            <Button size="small" onClick={() => void fetchAnalysis()}>
              Retry
            </Button>
          }
        />
      )}

      {loading && !data ? (
        <div className="aa-loading">
          <Spin size="large" />
          <p>Analyzing atmospheric conditions...</p>
        </div>
      ) : data ? (
        <>
          <div className="aa-location-strip">
            <div>
              <span>ANALYSIS LOCATION</span>
              <strong>{selectedLocation}</strong>
            </div>
            <Tag color="success">Latest API reading</Tag>
          </div>

          <Row gutter={[18, 18]}>
            <Col xs={24} lg={10}>
              <Card className="aa-card aa-score-card">
                <div className="aa-card-heading">
                  <div>
                    <span className="aa-card-label">OVERALL ASSESSMENT</span>
                    <h2>Fog Risk Score</h2>
                  </div>
                  <Gauge size={21} color={riskColor} />
                </div>

                <div className="aa-score-content">
                  <Progress
                    type="dashboard"
                    percent={data.risk.score}
                    size={190}
                    strokeWidth={10}
                    strokeColor={riskColor}
                    trailColor="#edf1f4"
                    format={(percent) => (
                      <div className="aa-score-number">
                        <strong>{percent}</strong>
                        <span>OUT OF 100</span>
                      </div>
                    )}
                  />

                  <Tag
                    color={
                      data.risk.level === "HIGH"
                        ? "red"
                        : data.risk.level === "MODERATE"
                          ? "orange"
                          : "green"
                    }
                  >
                    {data.risk.level} RISK
                  </Tag>
                </div>

                <p className="aa-score-description">
                  {data.risk.level === "HIGH"
                    ? "Multiple weather indicators suggest elevated fog-related risk. Use caution and consider delaying non-essential travel."
                    : data.risk.level === "MODERATE"
                      ? "Some weather indicators may contribute to reduced visibility. Check local conditions before travelling."
                      : "Current indicators suggest relatively low fog-related risk. Continue monitoring changing conditions."}
                </p>
              </Card>
            </Col>

            <Col xs={24} lg={14}>
              <Card className="aa-card">
                <div className="aa-card-heading">
                  <div>
                    <span className="aa-card-label">ATMOSPHERIC DATA</span>
                    <h2>Environmental Parameters</h2>
                  </div>
                  <CloudFog size={21} color="#079669" />
                </div>

                <div className="aa-parameter-grid">
                  <div className="aa-parameter">
                    <Eye size={19} color="#3b82f6" />
                    <span>Visibility</span>
                    <strong>
                      {visibility == null
                        ? "Unavailable"
                        : `${(visibility / 1000).toFixed(2)} km`}
                    </strong>
                  </div>

                  <div className="aa-parameter">
                    <Droplets size={19} color="#0ea5e9" />
                    <span>Humidity</span>
                    <strong>
                      {data.weather.relative_humidity_2m}%
                    </strong>
                  </div>

                  <div className="aa-parameter">
                    <Thermometer size={19} color="#f97316" />
                    <span>Temperature</span>
                    <strong>
                      {data.weather.temperature_2m}°C
                    </strong>
                  </div>

                  <div className="aa-parameter">
                    <Wind size={19} color="#8b5cf6" />
                    <span>Wind speed</span>
                    <strong>
                      {data.weather.wind_speed_10m} km/h
                    </strong>
                  </div>

                  <div className="aa-parameter">
                    <Activity size={19} color="#079669" />
                    <span>Dew point</span>
                    <strong>
                      {data.weather.dew_point_2m}°C
                    </strong>
                  </div>

                  <div className="aa-parameter">
                    <Gauge size={19} color="#d18b23" />
                    <span>Dew point spread</span>
                    <strong>
                      {dewSpread?.toFixed(1)}°C
                    </strong>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>

          <Row gutter={[18, 18]} className="aa-section-row">
            <Col xs={24} lg={12}>
              <Card className="aa-card">
                <div className="aa-card-heading">
                  <div>
                    <span className="aa-card-label">WHY THIS SCORE?</span>
                    <h2>Risk Contributors</h2>
                  </div>
                  <AlertTriangle size={21} color="#e9a23b" />
                </div>

                {data.risk.reasons.length > 0 ? (
                  data.risk.reasons.map((reason, index) => (
                    <div className="aa-list-item" key={index}>
                      <span className="aa-list-icon warning">
                        <AlertTriangle size={15} />
                      </span>
                      <span>{reason}</span>
                    </div>
                  ))
                ) : (
                  <div className="aa-list-item">
                    <span className="aa-list-icon success">
                      <CheckCircle2 size={15} />
                    </span>
                    <span>No major risk indicators detected.</span>
                  </div>
                )}
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card className="aa-card">
                <div className="aa-card-heading">
                  <div>
                    <span className="aa-card-label">RECOMMENDED ACTIONS</span>
                    <h2>Safety Recommendations</h2>
                  </div>
                  <ShieldCheck size={21} color="#079669" />
                </div>

                {data.risk.recommendations.map((item, index) => (
                  <div className="aa-list-item" key={index}>
                    <span className="aa-list-icon success">
                      <CheckCircle2 size={15} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </Card>
            </Col>
          </Row>

          <Card className="aa-method-card">
            <h3>Understanding the assessment</h3>
            <p>
              FogShield AI calculates a heuristic risk score using the
              available visibility, humidity, temperature-to-dew-point
              spread, and weather-code indicators returned by the weather
              provider. The score is an indicator, not a calibrated
              meteorological forecast or a direct measurement of road
              visibility.
            </p>
            <div className="aa-method-footer">
              <span>Source: {data.source}</span>
              <span>
                Coordinates: {data.location.latitude.toFixed(4)},{" "}
                {data.location.longitude.toFixed(4)}
              </span>
            </div>
          </Card>
        </>
      ) : (
        <div className="aa-empty">
          <CloudFog size={36} />
          <h3>No analysis available</h3>
          <p>Check your backend connection and retry.</p>
          <Button type="primary" onClick={() => void fetchAnalysis()}>
            Retry
          </Button>
        </div>
      )}
    </div>
  );
}
