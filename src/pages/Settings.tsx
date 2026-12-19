
import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Divider,
  InputNumber,
  Select,
  Switch,
  Typography,
  message,
} from "antd";
import {
  BellRing,
  Check,
  Cloud,
  Database,
  MapPin,
  RefreshCw,
  Settings as SettingsIcon,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import "../styles/Settings.css";

const { Title, Text } = Typography;

interface AppSettings {
  defaultCity: string;
  highRiskThreshold: number;
  moderateRiskThreshold: number;
  emailAlerts: boolean;
  highRiskAlerts: boolean;
  moderateRiskAlerts: boolean;
  soundAlerts: boolean;
  compactView: boolean;
}

const DEFAULT_SETTINGS: AppSettings = {
  defaultCity: "Jodhpur",
  highRiskThreshold: 75,
  moderateRiskThreshold: 45,
  emailAlerts: false,
  highRiskAlerts: true,
  moderateRiskAlerts: true,
  soundAlerts: false,
  compactView: false,
};

const SETTINGS_KEY = "fogshield_settings";

function loadSettings(): AppSettings {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved
      ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
      : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function Settings() {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const updateSetting = <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const saveSettings = () => {
    if (
      settings.moderateRiskThreshold < 0 ||
      settings.highRiskThreshold > 100 ||
      settings.moderateRiskThreshold >= settings.highRiskThreshold
    ) {
      message.error(
        "High-risk threshold must be greater than moderate-risk threshold."
      );
      return;
    }

    setSaving(true);

    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      message.success("Settings saved successfully.");
    } catch {
      message.error("Could not save settings in browser storage.");
    } finally {
      setSaving(false);
    }
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(DEFAULT_SETTINGS)
    );
    message.success("Settings restored to defaults.");
  };

  return (
    <div className="settings-page">
      <div className="settings-page-header">
        <div>
          <div className="settings-eyebrow">
            <SettingsIcon size={15} />
            PREFERENCES & CONFIGURATION
          </div>
          <Title level={2}>Settings</Title>
          <Text type="secondary">
            Configure your FogShield monitoring experience.
          </Text>
        </div>

        <Button
          type="primary"
          icon={<Check size={16} />}
          loading={saving}
          onClick={saveSettings}
        >
          Save Changes
        </Button>
      </div>

      <div className="settings-content">
        <div className="settings-main-column">
          <Card className="settings-card">
            <div className="settings-card-heading">
              <div className="settings-card-icon">
                <MapPin size={19} />
              </div>
              <div>
                <Title level={4}>Location preferences</Title>
                <Text type="secondary">
                  Choose the city used as your default monitoring location.
                </Text>
              </div>
            </div>

            <Divider />

            <div className="settings-field">
              <div>
                <Text strong>Default monitoring city</Text>
                <Text type="secondary">
                  Your preferred location when opening monitoring tools.
                </Text>
              </div>

              <Select
                value={settings.defaultCity}
                onChange={(value) =>
                  updateSetting("defaultCity", value)
                }
                options={[
                  "Jodhpur",
                  "Jaipur",
                  "Delhi",
                  "Mumbai",
                  "Bengaluru",
                  "Chandigarh",
                ].map((city) => ({
                  label: city,
                  value: city,
                }))}
                style={{ width: 180 }}
              />
            </div>
          </Card>

          <Card className="settings-card">
            <div className="settings-card-heading">
              <div className="settings-card-icon">
                <BellRing size={19} />
              </div>
              <div>
                <Title level={4}>Alert preferences</Title>
                <Text type="secondary">
                  Choose which risk levels you want highlighted.
                </Text>
              </div>
            </div>

            <Divider />

            <div className="settings-toggle-row">
              <div>
                <Text strong>High-risk alerts</Text>
                <Text type="secondary">
                  Highlight locations classified as high risk.
                </Text>
              </div>
              <Switch
                checked={settings.highRiskAlerts}
                onChange={(value) =>
                  updateSetting("highRiskAlerts", value)
                }
              />
            </div>

            <div className="settings-toggle-row">
              <div>
                <Text strong>Moderate-risk alerts</Text>
                <Text type="secondary">
                  Highlight locations classified as moderate risk.
                </Text>
              </div>
              <Switch
                checked={settings.moderateRiskAlerts}
                onChange={(value) =>
                  updateSetting("moderateRiskAlerts", value)
                }
              />
            </div>

            <div className="settings-toggle-row">
              <div>
                <Text strong>Email notifications</Text>
                <Text type="secondary">
                  Preference for future email alert integration.
                </Text>
              </div>
              <Switch
                checked={settings.emailAlerts}
                onChange={(value) =>
                  updateSetting("emailAlerts", value)
                }
              />
            </div>

            <div className="settings-toggle-row">
              <div>
                <Text strong>Sound alerts</Text>
                <Text type="secondary">
                  Preference for future in-app sound notifications.
                </Text>
              </div>
              <Switch
                checked={settings.soundAlerts}
                onChange={(value) =>
                  updateSetting("soundAlerts", value)
                }
              />
            </div>
          </Card>

          <Card className="settings-card">
            <div className="settings-card-heading">
              <div className="settings-card-icon">
                <SlidersHorizontal size={19} />
              </div>
              <div>
                <Title level={4}>Risk configuration</Title>
                <Text type="secondary">
                  Set your preferred display thresholds.
                </Text>
              </div>
            </div>

            <Divider />

            <div className="settings-threshold-grid">
              <div className="settings-threshold-field">
                <Text strong>Moderate risk begins at</Text>
                <InputNumber
                  min={0}
                  max={99}
                  value={settings.moderateRiskThreshold}
                  onChange={(value) =>
                    updateSetting(
                      "moderateRiskThreshold",
                      value ?? 45
                    )
                  }
                  addonAfter="/ 100"
                  style={{ width: "100%", marginTop: 10 }}
                />
              </div>

              <div className="settings-threshold-field">
                <Text strong>High risk begins at</Text>
                <InputNumber
                  min={1}
                  max={100}
                  value={settings.highRiskThreshold}
                  onChange={(value) =>
                    updateSetting(
                      "highRiskThreshold",
                      value ?? 75
                    )
                  }
                  addonAfter="/ 100"
                  style={{ width: "100%", marginTop: 10 }}
                />
              </div>
            </div>

            <div className="settings-threshold-info">
              <ShieldCheck size={16} />
              <span>
                These are saved display preferences only. The current
                backend uses its own risk classification thresholds.
              </span>
            </div>
          </Card>

          <Card className="settings-card">
            <div className="settings-card-heading">
              <div className="settings-card-icon">
                <Cloud size={19} />
              </div>
              <div>
                <Title level={4}>Display preferences</Title>
                <Text type="secondary">
                  Manage how information is presented.
                </Text>
              </div>
            </div>

            <Divider />

            <div className="settings-toggle-row">
              <div>
                <Text strong>Compact dashboard layout</Text>
                <Text type="secondary">
                  Preference for a more condensed interface.
                </Text>
              </div>
              <Switch
                checked={settings.compactView}
                onChange={(value) =>
                  updateSetting("compactView", value)
                }
              />
            </div>
          </Card>
        </div>

        <div className="settings-side-column">
          <Card className="settings-info-card">
            <div className="settings-info-icon">
              <Database size={22} />
            </div>
            <Title level={4}>Storage</Title>
            <Text type="secondary">
              Your preferences are currently saved in this browser using
              localStorage.
            </Text>

            <Divider />

            <div className="settings-info-item">
              <span>Storage type</span>
              <strong>Local browser</strong>
            </div>
            <div className="settings-info-item">
              <span>Cloud sync</span>
              <strong>Not connected</strong>
            </div>
            <div className="settings-info-item">
              <span>Account sync</span>
              <strong>Not available</strong>
            </div>
          </Card>

          <Card className="settings-reset-card">
            <RefreshCw size={20} />
            <Title level={4}>Reset preferences</Title>
            <Text type="secondary">
              Restore FogShield settings to their default values.
            </Text>
            <Button
              block
              onClick={resetSettings}
              style={{ marginTop: 18 }}
            >
              Reset to defaults
            </Button>
          </Card>
        </div>
      </div>

      <div className="settings-bottom-note">
        <ShieldCheck size={16} />
        Your preferences are stored locally on this device.
      </div>
    </div>
  );
}
