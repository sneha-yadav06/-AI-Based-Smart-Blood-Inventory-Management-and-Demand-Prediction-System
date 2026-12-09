# AI-Based Smart Blood Inventory Management and Demand Prediction System (Frontend)
## Run locally
1. Install Node.js (v18+) from https://nodejs.org
2. In this folder run: `npm install`
3. Then: `npm run dev` and open the link shown (usually http://localhost:5173)
Login: pick a role and organisation, any valid email, password of 6+ characters. Data is saved in localStorage (clear site data to reset).
## Folder guide
- src/data.js – sample data + helper functions (alerts, forecast)
- src/components/ui.jsx – reusable Stat, Badge, Field, Bars chart
- src/pages/ – one file per page (Login, Dashboard, Inventory, Search, Requests, Alerts, Prediction, Directory)
- src/App.jsx – layout, navigation, localStorage state
- src/styles.css – all styling
Prediction numbers are dummy data; no ML model is connected.
