
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Col,
  Row,
  Spin,
  Tag,
} from "antd";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock3,
  CloudFog,
  MapPin,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

import { getFogRisk } from "../services/api";
import type { FogShieldResponse } from "../types/weather";
import "../styles/AnalysisAlerts.css";

interface MonitoredLocation {
  name: string;
  state: string;
  latitude: number;
  longitude: number;
}

interface LocationResult extends MonitoredLocation {
  data?: FogShieldResponse;
  error?: string;
}

const monitoredLocations: MonitoredLocation[] = [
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

export default function Alerts() {
  const [results, setResults] = useState<LocationResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    setError("");

    const responses = await Promise.all(
      monitoredLocations.map(async (location): Promise<LocationResult> => {
        try {
          const data = await getFogRisk(
            location.latitude,
            location.longitude
          );

          return { ...location, data };
        } catch (err: unknown) {
          return {
            ...location,
            error:
              err instanceof Error
                ? err.message
                : "Weather data unavailable",
          };
        }
      })
    );

    setResults(responses);
    setLastChecked(new Date());

    if (responses.every((item) => !item.data)) {
      setError("Unable to retrieve weather data for monitored locations.");
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchAlerts();
  }, [fetchAlerts]);

  const highRisk = results.filter(
    (item) => item.data?.risk.level === "HIGH"
  );

  const moderateRisk = results.filter(
    (item) => item.data?.risk.level === "MODERATE"
  );

  const lowRisk = results.filter(
    (item) => item.data?.risk.level === "LOW"
  );

  const unavailable = results.filter((item) => !item.data);

  const activeAlerts = [...highRisk, ...moderateRisk];

  return (
    <div className="analysis-alerts-page">
      <div className="aa-page-header">
        <div>
          <div className="aa-eyebrow">
            <Bell size={15} />
            ENVIRONMENTAL NOTIFICATIONS
          </div>
          <h1>Alerts & Notifications</h1>
          <p>
            Monitor locations with elevated fog-related weather risk.
          </p>
        </div>

        <Button
          icon={<RefreshCw size={15} />}
          loading={loading}
          onClick={() => void fetchAlerts()}
        >
          Refresh Alerts
        </Button>
      </div>

      <Alert
        type="info"
        showIcon
        message="Live weather-based alerts"
        description="Alerts are generated from the latest weather API readings. They are not push notifications or a stored alert history."
        className="aa-alert-info"
      />

      {error && (
        <Alert
          type="error"
          showIcon
          message="Monitoring service unavailable"
          description={error}
          action={
            <Button size="small" onClick={() => void fetchAlerts()}>
              Retry
            </Button>
          }
        />
      )}

      <Row gutter={[16, 16]} className="aa-alert-stats">
        <Col xs={12} lg={6}>
          <Card className="aa-card aa-alert-stat">
            <div className="aa-stat-top">
              <span>High Risk</span>
              <span className="aa-stat-icon danger">
                <ShieldAlert size={19} />
              </span>
            </div>
            <h2>{highRisk.length}</h2>
            <small>Locations requiring caution</small>
          </Card>
        </Col>

        <Col xs={12} lg={6}>
          <Card className="aa-card aa-alert-stat">
            <div className="aa-stat-top">
              <span>Moderate Risk</span>
              <span className="aa-stat-icon warning">
                <TriangleAlert size={19} />
              </span>
            </div>
            <h2>{moderateRisk.length}</h2>
            <small>Locations to monitor</small>
          </Card>
        </Col>

        <Col xs={12} lg={6}>
          <Card className="aa-card aa-alert-stat">
            <div className="aa-stat-top">
              <span>Low Risk</span>
              <span className="aa-stat-icon success">
                <ShieldCheck size={19} />
              </span>
            </div>
            <h2>{lowRisk.length}</h2>
            <small>Lower estimated risk</small>
          </Card>
        </Col>

        <Col xs={12} lg={6}>
          <Card className="aa-card aa-alert-stat">
            <div className="aa-stat-top">
              <span>Unavailable</span>
              <span className="aa-stat-icon neutral">
                <CloudFog size={19} />
              </span>
            </div>
            <h2>{unavailable.length}</h2>
            <small>Locations without readings</small>
          </Card>
        </Col>
      </Row>

      <div className="aa-alert-section-heading">
        <div>
          <h2>Current Risk Alerts</h2>
          <p>
            {activeAlerts.length} locations currently have moderate or high
            estimated risk.
          </p>
        </div>

        {lastChecked && (
          <span className="aa-checked-time">
            <Clock3 size={14} />
            Checked {lastChecked.toLocaleTimeString()}
          </span>
        )}
      </div>

      {loading && results.length === 0 ? (
        <div className="aa-loading">
          <Spin size="large" />
          <p>Checking weather conditions across monitored locations...</p>
        </div>
      ) : activeAlerts.length > 0 ? (
        <div className="aa-alert-list">
          {activeAlerts
            .sort((a, b) => {
              const scoreA = a.data?.risk.score ?? 0;
              const scoreB = b.data?.risk.score ?? 0;
              return scoreB - scoreA;
            })
            .map((item) => {
              const risk = item.data!.risk;
              const isHigh = risk.level === "HIGH";

              return (
                <Card
                  key={item.name}
                  className={`aa-card aa-alert-card ${
                    isHigh ? "high-alert" : "moderate-alert"
                  }`}
                >
                  <div className="aa-alert-card-top">
                    <div className="aa-alert-title">
                      <span
                        className={`aa-alert-symbol ${
                          isHigh ? "danger" : "warning"
                        }`}
                      >
                        {isHigh ? (
                          <ShieldAlert size={20} />
                        ) : (
                          <AlertTriangle size={20} />
                        )}
                      </span>

                      <div>
                        <h3>
                          {isHigh
                            ? "High fog-risk conditions"
                            : "Moderate fog-risk conditions"}
                        </h3>
                        <p>
                          <MapPin size={13} />
                          {item.name}, {item.state}
                        </p>
                      </div>
                    </div>

                    <Tag color={isHigh ? "red" : "orange"}>
                      {risk.level} RISK
                    </Tag>
                  </div>

                  <div className="aa-alert-score-row">
                    <div>
                      <span>Risk score</span>
                      <strong>{risk.score}/100</strong>
                    </div>

                    <div>
                      <span>Visibility</span>
                      <strong>
                        {item.data?.weather.visibility == null
                          ? "Unavailable"
                          : `${(
                              item.data.weather.visibility / 1000
                            ).toFixed(1)} km`}
                      </strong>
                    </div>

                    <div>
                      <span>Humidity</span>
                      <strong>
                        {item.data?.weather.relative_humidity_2m}%
                      </strong>
                    </div>
                  </div>

                  <div className="aa-alert-reason">
                    <strong>Assessment factors</strong>
                    {risk.reasons.length > 0 ? (
                      <ul>
                        {risk.reasons.map((reason, index) => (
                          <li key={index}>{reason}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No additional risk factors were returned.</p>
                    )}
                  </div>

                  <div className="aa-alert-action">
                    <ShieldCheck size={16} />
                    <span>
                      {risk.recommendations[0] ??
                        "Monitor local weather conditions before travelling."}
                    </span>
                  </div>
                </Card>
              );
            })}
        </div>
      ) : (
        <Card className="aa-card aa-no-alerts">
          <CheckCircle2 size={36} color="#079669" />
          <h3>No elevated-risk alerts</h3>
          <p>
            No monitored location currently has a moderate or high
            risk classification based on available readings.
          </p>
        </Card>
      )}

      <Card className="aa-card aa-monitoring-card">
        <div className="aa-card-heading">
          <div>
            <span className="aa-card-label">MONITORING STATUS</span>
            <h2>All Monitored Locations</h2>
          </div>
          <MapPin size={20} color="#079669" />
        </div>

        {results.map((item) => {
          const level = item.data?.risk.level;

          return (
            <div className="aa-monitor-row" key={item.name}>
              <div className="aa-monitor-location">
                <span
                  className={`aa-monitor-dot ${
                    level === "HIGH"
                      ? "danger"
                      : level === "MODERATE"
                        ? "warning"
                        : level === "LOW"
                          ? "success"
                          : "neutral"
                  }`}
                />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.state}</small>
                </div>
              </div>

              {item.data ? (
                <Tag
                  color={
                    level === "HIGH"
                      ? "red"
                      : level === "MODERATE"
                        ? "orange"
                        : "green"
                  }
                >
                  {level} · {item.data.risk.score}/100
                </Tag>
              ) : (
                <Tag color="default">
                  {item.error ? "Unavailable" : "Waiting"}
                </Tag>
              )}
            </div>
          );
        })}
      </Card>
    </div>
  );
}
