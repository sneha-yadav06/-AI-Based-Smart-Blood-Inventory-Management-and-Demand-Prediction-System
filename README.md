# AI-Based-Smart-Blood-Inventory-Management-and-Demand-Prediction-System

## Project Status
This is a **basic frontend prototype** made for reference and demonstration.
Only the frontend is working at present. The complete system (Flask backend, database and Random Forest model) has **not been implemented yet**.

## About the Project
A web-based platform that connects hospitals and blood banks on one common platform. It is meant to manage blood inventory, check blood availability, handle blood requests, monitor expiry dates and predict future blood demand using machine learning.

## Technologies

### Used in the current prototype
- HTML5, CSS3, JavaScript (ES6+)
- React.js (React 18) with Vite as the build tool and development server
- Node.js and npm (to install and run the frontend)
- Browser localStorage (temporary data storage for the demo)

### Planned for the full project
- Python
- Flask (backend and REST APIs)
- Random Forest (machine learning model for blood demand prediction)
- Database (to be decided, e.g. SQLite / MySQL)

## Features Currently Working (Frontend Only)
- Login and Registration for Hospital Staff and Blood Bank Staff, with form validation and role-based navigation
- Dashboard showing total units, hospitals, blood banks, pending requests, low-stock alerts, near-expiry alerts and charts
- Inventory Management: add, view, edit and delete blood unit records (Blood Bank staff)
- Blood Availability Search by blood group, component, and hospital/blood bank
- Blood Request Management: create requests (Hospital staff) and change status to Pending, Approved, Rejected or Completed (Blood Bank staff)
- Alerts and Notifications for low stock, near-expiry units and urgent requests, with warning and emergency colours
- Demand Prediction page showing a 7-day forecast, stock vs demand charts and shortage warnings
- Hospital and Blood Bank directory with their available stock
- Responsive design for laptop, tablet and mobile
- Data is saved in localStorage so it stays after a page refresh

## Not Implemented Yet
- Flask backend server and APIs
- Database (data is not shared between users or computers)
- Real login authentication and security
- Random Forest model training and real demand prediction (the prediction page currently uses **dummy data only**)
- Real-time notifications (SMS / email)

## How to Run Locally
1. Install Node.js (v18 or newer) from https://nodejs.org
2. Open a terminal in the project folder (the folder that contains `package.json`)
3. Run `npm install`
4. Run `npm run dev`
5. Open the link shown in the terminal (usually http://localhost:5173)

**Demo login:** choose a role and organisation, then enter any valid email and a password of 6 or more characters.

To reset the sample data, clear the site data (localStorage) in your browser.

## Project Structure
```
src/
  data.js            Sample data and helper functions (alerts, forecast)
  App.jsx            Layout, navigation and localStorage state
  styles.css         All styling
  components/ui.jsx  Reusable parts (Stat, Badge, Field, Bars chart)
  pages/             One file per page (Login, Dashboard, Inventory, Search,
                     Requests, Alerts, Prediction, Directory)
```

## Future Scope
- Build the Flask backend with REST APIs for inventory, requests and alerts
- Connect a database to store hospital, blood bank, inventory and request data
- Train a Random Forest model on historical blood usage data and connect it to the Prediction page through a Flask API
- Secure login using JWT authentication
- Real-time alerts through SMS and email

## Note
All hospital names, blood stock, requests and predictions in this project are **sample data** for demonstration only.
