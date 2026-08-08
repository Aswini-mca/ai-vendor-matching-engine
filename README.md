# Vendor Matching Engine

An AI-ready vendor recommendation platform built with the MERN stack. The application helps customers find suitable celebration vendors based on location, budget, theme, rating, response rate, and experience.

## Features

* Create celebration requirements
* Vendor recommendation and ranking
* Explainable vendor matching score
* Vendor score breakdown and matching reasons
* Vendor invitation flow
* Admin dashboard with analytics
* MongoDB-based data persistence
* Responsive React UI
* Production deployment with Netlify and Render

## Matching Engine

The MVP uses an explainable weighted scoring model with a maximum score of 100:

| Factor        | Weight |
| ------------- | -----: |
| Location      |     25 |
| Budget        |     25 |
| Theme         |     20 |
| Rating        |     15 |
| Response Rate |     10 |
| Experience    |      5 |

The engine returns the overall score, confidence level, score breakdown, and reasons for the recommendation.

The current implementation is a rule-based MVP designed as a foundation for future AI/ML-based ranking and personalization.

## Tech Stack

**Frontend**

* React
* Vite
* React Bootstrap
* Axios
* React Router

**Backend**

* Node.js
* Express.js
* MongoDB
* Mongoose

**Deployment**

* Netlify — Frontend
* Render — Backend
* MongoDB Atlas — Database

## Project Structure

```text
vendor-matching-engine/
├── client/       # React frontend
├── server/       # Node.js/Express backend
└── docs/         # Assessment documentation
```

## Local Setup

### Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run:

```bash
npm run seed
npm start
```

### Frontend

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run:

```bash
npm run dev
```

## Live Demo

**Frontend:**
https://papaya-tiramisu-7cfc03.netlify.app/

**Backend API:**
https://vendor-matching-api-a6me.onrender.com


## Future Improvements

* AI/NLP-based requirement understanding
* ML-based vendor ranking
* Historical booking/conversion prediction
* Semantic vendor matching using embeddings
* Personalized recommendations
* Real-time vendor availability
* Advanced analytics and monitoring
