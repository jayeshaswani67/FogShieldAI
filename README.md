
# FogShield AI 🌫️

### Winter Road-Weather Intelligence & Fog Risk Monitoring

FogShield AI is a weather intelligence platform designed to help commuters understand conditions that may contribute to fog and reduced road visibility during winter.

It analyzes weather parameters, calculates an explainable fog-risk score, and provides safety recommendations to help users make more informed travel decisions.

## 🚀 Features

- **Live Weather Monitoring** – Retrieve current weather information for selected locations.
- **Fog Risk Detection** – Calculate a risk score using visibility, humidity, dew point spread, and weather codes.
- **Risk Classification** – Categorize conditions into LOW, MODERATE, and HIGH.
- **Explainable Risk Analysis** – Display the factors contributing to the risk score.
- **Live Map** – View weather-risk information across multiple cities.
- **Alerts Dashboard** – Identify locations with elevated estimated fog risk.
- **Risk History** – Store and review locally saved scan records.
- **Settings** – Configure local display preferences and default location.

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Ant Design
- Recharts
- React Leaflet
- Axios
- Lucide React

### Backend
- Python 3.12
- AWS Lambda
- Amazon API Gateway
- Open-Meteo Weather API

### Infrastructure
- AWS Lambda for serverless processing
- API Gateway for HTTP endpoints
- Vercel for frontend hosting (or AWS S3 + CloudFront)

## 🏗️ Architecture

```text
User
  |
  v
React + TypeScript Frontend
  |
  | HTTPS Request
  v
Amazon API Gateway
  |
  v
AWS Lambda (Python)
  |
  | Fetch weather data
  v
Open-Meteo API
  |
  v
Fog Risk Calculation
  |
  v
JSON Response
  |
  v
Dashboard and Risk Analysis
```

## 📁 Project Structure

```text
FogShieldAI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── public/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── lambda_function.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/FogShieldAI.git
cd FogShieldAI
```

### 2. Start the frontend

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000/weather
```

Replace this URL with your deployed API Gateway endpoint when deploying.

Run the application:

```bash
npm run dev
```

### 3. Test the Python backend locally

```bash
cd backend
python -m http.server 8000
```

Note: This command only serves files. It does not execute the Lambda handler as an HTTP API. Use the local Lambda test command or AWS Lambda for actual API testing.

## ☁️ AWS Deployment

### Backend

1. Create an AWS Lambda function using Python 3.12.
2. Upload the backend deployment ZIP.
3. Set the handler to:

   `lambda_function.lambda_handler`

4. Create an API Gateway HTTP API.
5. Connect the API to the Lambda function.
6. Create a `GET /weather` route.
7. Configure CORS for your frontend origin.
8. Deploy the API and copy its invoke URL.

### Frontend

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Set the project root directory to `frontend`.
4. Add the environment variable:

   `VITE_API_URL=https://YOUR_API_ID.execute-api.YOUR_REGION.amazonaws.com/weather`

5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy.

## 🌁 Fog Risk Calculation

The backend uses a rule-based scoring system based on:

- Visibility
- Relative humidity
- Temperature and dew point difference
- Weather codes

Risk categories:

| Score | Classification |
|---|---|
| 0–44 | LOW |
| 45–74 | MODERATE |
| 75–100 | HIGH |

The score is a heuristic estimate based on available weather data. It is not a validated meteorological forecast or a direct measurement of road-level visibility.

## 🔮 Future Improvements

- Persistent cloud-based risk history
- Real-time notification integration
- More weather stations and data sources
- Improved fog prediction models
- AI-generated explanations
- More granular geographic risk monitoring

## 👨‍💻 Team

Built for **WeMakeDevs Winter Hacks 2026**, in collaboration with AWS Builder Center.

## 📄 License

This project is licensed under the MIT License.
