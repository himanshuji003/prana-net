# PRANA-NET | Environmental Monitoring Platform

PRANA-NET brings environmental monitoring and civic issue reporting together through dedicated citizen, officer and official dashboards.

## Architecture
React + TypeScript + Vite frontend, Express REST API, MongoDB/Mongoose persistence, Redis integration, MapLibre maps and Tailwind CSS.

## Features
- Separate dashboards for citizens, officers and officials.
- Sensor data and geographic visualization components.
- Issue reporting and issue-update API modules.
- Registration and login implementation using bcrypt and JWT.
- API health endpoint reporting MongoDB connection status.

## Getting started

```bash
git clone https://github.com/himanshuji003/prana-net.git
cd prana-net
npm install
```

Copy the root and backend .env.example files to .env in their respective directories. Configure VITE_API_URL, MONGO_URI, PORT, ALLOWED_ORIGINS, JWT_SECRET, REDIS_PASS and REDIS_PORT. The Redis host is currently configured in backend/config/redis.js; adapt it to your own instance if necessary.

Run in separate terminals:
```bash
npm start
npm run dev
```

## API overview
| Path | Purpose |
| --- | --- |
| /health | Service and MongoDB health |
| /api/test | Connectivity check |
| /api/users | User operations |
| /api/issues | Civic issues |
| /api/updates | Issue updates |
| /api/sensor | Sensor operations |

## Repository structure
- src/pages: dashboards and landing page
- src/components: shared UI and map components
- backend: routes, controllers, models and configuration
- netlify.toml / render.yaml: deployment configuration

## Development status
The authentication and Redis integration are under development. A running MongoDB and Redis instance are required for backend startup. Production readiness and live sensor connectivity have not been verified.

## Author

[Himanshu Kushwaha](https://github.com/himanshuji003)
