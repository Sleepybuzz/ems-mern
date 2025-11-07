# Employee Management System (MERN)

**Contents**
- `server/` - Node.js + Express backend with Mongoose models and CRUD API
- `client/` - React frontend (simple, fetch-based) with form validation and responsive layout

## Quick start (development)
1. Backend
   - `cd server`
   - `npm install`
   - Set environment variable `MONGO_URI` e.g.:
     `export MONGO_URI='mongodb://localhost:27017/ems'` (Windows PowerShell: `$env:MONGO_URI="mongodb://..."`)
   - `npm run dev` (uses nodemon) or `node index.js`

2. Frontend
   - `cd client`
   - `npm install`
   - `npm start`

## Notes
- API base: `/api/employees`
- Sample validation is implemented on both client (basic) and server (express-validator).
- Replace `MONGO_URI` with your MongoDB connection string (MongoDB Atlas or local).
