
import { useMemo, useState } from "react";
import {
  Card,
  Col,
  Empty,
  Modal,
  Progress,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  Button,
  Popconfirm,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  Activity,
  CalendarDays,
  Clock3,
  Database,
  Download,
  Filter,
  History as HistoryIcon,
  MapPin,
  RefreshCw,
  Trash2,
  TrendingUp,
} from "lucide-react";
import "../styles/History.css";

const { Title, Text } = Typography;

interface HistoryRecord {
  id: string;
  city: string;
  timestamp: string;
  score: number;
  level: "LOW" | "MODERATE" | "HIGH";
  temperature: number;
  humidity: number;
  visibility: number | null;
  windSpeed: number;
}

const STORAGE_KEY = "fogshield_history";

function getHistory(): HistoryRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveFogHistory(
  record: Omit<HistoryRecord, "id" | "timestamp">
) {
  const history = getHistory();

  const newRecord: HistoryRecord = {
    ...record,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([newRecord, ...history].slice(0, 500))
  );
}

export default function History() {
  const [records, setRecords] = useState<HistoryRecord[]>(getHistory);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesLevel =
        filter === "ALL" || record.level === filter;

      const matchesCity = record.city
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesLevel && matchesCity;
    });
  }, [records, filter, search]);

  const highCount = records.filter(
    (r) => r.level === "HIGH"
  ).length;

  const moderateCount = records.filter(
    (r) => r.level === "MODERATE"
  ).length;

  const lowCount = records.filter(
    (r) => r.level === "LOW"
  ).length;

  const averageScore = records.length
    ? Math.round(
        records.reduce((sum, r) => sum + r.score, 0) /
          records.length
      )
    : 0;

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setRecords([]);
  };

  const exportHistory = () => {
    const blob = new Blob(
      [JSON.stringify(records, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "fogshield-history.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  const columns: ColumnsType<HistoryRecord> = [
    {
      title: "LOCATION",
      dataIndex: "city",
      key: "city",
      render: (city: string) => (
        <Space>
          <div className="history-location-icon">
            <MapPin size={16} />
          </div>
          <Text strong>{city}</Text>
        </Space>
      ),
    },
    {
      title: "DATE & TIME",
      dataIndex: "timestamp",
      key: "timestamp",
      render: (value: string) => (
        <div className="history-date">
          <Text>
            {new Date(value).toLocaleDateString()}
          </Text>
          <Text type="secondary">
            {new Date(value).toLocaleTimeString()}
          </Text>
        </div>
      ),
    },
    {
      title: "RISK SCORE",
      dataIndex: "score",
      key: "score",
      render: (score: number) => (
        <div className="history-score">
          <Progress
            percent={score}
            size="small"
            showInfo={false}
            strokeColor={
              score >= 75
                ? "#e5484d"
                : score >= 45
                ? "#e6a23c"
                : "#079669"
            }
          />
          <Text strong>{score}/100</Text>
        </div>
      ),
    },
    {
      title: "RISK LEVEL",
      dataIndex: "level",
      key: "level",
      render: (level: string) => (
        <Tag
          color={
            level === "HIGH"
              ? "red"
              : level === "MODERATE"
              ? "orange"
              : "green"
          }
        >
          {level}
        </Tag>
      ),
    },
    {
      title: "VISIBILITY",
      dataIndex: "visibility",
      key: "visibility",
      render: (value: number | null) =>
        value == null ? "Unavailable" : `${(value / 1000).toFixed(1)} km`,
    },
    {
      title: "HUMIDITY",
      dataIndex: "humidity",
      key: "humidity",
      render: (value: number) => `${value}%`,
    },
  ];

  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <div className="history-eyebrow">
            <HistoryIcon size={15} />
            MONITORING RECORDS
          </div>

          <Title level={2}>Risk History</Title>

          <Text type="secondary">
            Review previously captured weather and fog-risk readings.
          </Text>
        </div>

        <Space wrap>
          <Button
            icon={<Download size={16} />}
            onClick={exportHistory}
            disabled={!records.length}
          >
            Export JSON
          </Button>

          <Popconfirm
            title="Clear all history?"
            description="This removes locally stored records from this browser."
            onConfirm={clearHistory}
            okText="Clear"
            cancelText="Cancel"
          >
            <Button
              danger
              icon={<Trash2 size={16} />}
              disabled={!records.length}
            >
              Clear History
            </Button>
          </Popconfirm>
        </Space>
      </div>

      <div className="history-storage-note">
        <Database size={17} />
        <span>
          Local browser storage · {records.length} saved records
        </span>
        <Button
          type="link"
          size="small"
          icon={<RefreshCw size={14} />}
          onClick={() => setRecords(getHistory())}
        >
          Refresh
        </Button>
      </div>

      <Row gutter={[16, 16]} className="history-stats">
        <Col xs={24} sm={12} xl={6}>
          <Card className="history-stat-card">
            <Statistic
              title="Total Records"
              value={records.length}
              prefix={<CalendarDays size={19} />}
            />
            <Text type="secondary">Saved observations</Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} xl={6}>
          <Card className="history-stat-card">
            <Statistic
              title="Average Risk Score"
              value={averageScore}
              suffix="/100"
              prefix={<TrendingUp size={19} />}
            />
            <Text type="secondary">Across saved readings</Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} xl={6}>
          <Card className="history-stat-card">
            <Statistic
              title="High Risk Records"
              value={highCount}
              valueStyle={{ color: "#e5484d" }}
            />
            <Text type="secondary">High-risk observations</Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} xl={6}>
          <Card className="history-stat-card">
            <Statistic
              title="Low Risk Records"
              value={lowCount}
              valueStyle={{ color: "#079669" }}
            />
            <Text type="secondary">
              {moderateCount} moderate observations
            </Text>
          </Card>
        </Col>
      </Row>

      <Card className="history-table-card">
        <div className="history-table-header">
          <div>
            <Title level={4}>Monitoring Timeline</Title>
            <Text type="secondary">
              {filteredRecords.length} matching observations
            </Text>
          </div>

          <Space wrap>
            <Select
              value={filter}
              onChange={setFilter}
              style={{ width: 150 }}
              suffixIcon={<Filter size={15} />}
              options={[
                { label: "All Risks", value: "ALL" },
                { label: "High Risk", value: "HIGH" },
                { label: "Moderate Risk", value: "MODERATE" },
                { label: "Low Risk", value: "LOW" },
              ]}
            />

            <input
              className="history-search"
              placeholder="Search city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Space>
        </div>

        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredRecords}
          pagination={{ pageSize: 8, showSizeChanger: true }}
          scroll={{ x: 850 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  records.length
                    ? "No records match your filters."
                    : "No monitoring history available yet."
                }
              />
            ),
          }}
        />
      </Card>

      <div className="history-footer">
        <Clock3 size={15} />
        Historical records are captured when a successful weather
        reading is saved. They are not automatically collected in
        the background.
      </div>
    </div>
  );
}
