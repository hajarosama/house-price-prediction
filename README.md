# House Price Prediction - End-to-End ML Web App

An end-to-end machine learning project that predicts house prices in India based on property details. The system trains a regression model on real listing data, serves predictions through a FastAPI backend, and provides a React frontend for users to enter property details and get an instant price estimate.

## Overview

- Data source: House Price dataset by Juhi Bhojani (Kaggle, ~187,000 real property listings from India) - https://www.kaggle.com/datasets/juhibhojani/house-price
- Model: Random Forest Regressor (chosen after comparing against Linear Regression)
- Backend: FastAPI serving predictions via a REST API
- Frontend: React + TypeScript + Vite

## Architecture

User -> React Frontend (port 5173)
   POST /predict
FastAPI Backend (port 8000)
   loads house_price.pkl at startup
scikit-learn Pipeline (preprocessing + Random Forest)
Predicted Price -> returned to Frontend -> shown to User

## Tech Stack

| Layer | Technology |
|---|---|
| Data and Modeling | Python, pandas, scikit-learn, matplotlib, seaborn |
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | React, TypeScript, Vite, React Router |
| Model Storage | joblib (.pkl) |

## Project Structure

house-price-project/
- notebooks/ - house_price_model.ipynb, house_price.pkl, locations.json, data/
- backend/ - app/main.py, app/schemas/prediction.py, app/services/preprocessing.py, app/services/inference.py, models/house_price.pkl, tests/test_prediction.py, requirements.txt
- frontend/ - src/api/predictionClient.ts, src/components/PredictionForm.tsx, src/pages/, src/types/prediction.ts, src/App.tsx, .env
- README.md

## Dataset

Source: House Price by Juhi Bhojani on Kaggle - https://www.kaggle.com/datasets/juhibhojani/house-price

The raw dataset (house_prices.csv, ~187,000 rows) is not committed to this repository due to its size. To reproduce the notebook:

1. Download the dataset from the Kaggle link above (requires a free Kaggle account)
2. Place the CSV file at notebooks/data/house_prices.csv

## Setup Instructions

### Prerequisites

- Python 3.11+
- Node.js 18+
- Git

### Backend Setup

cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload

The backend will run at http://localhost:8000. Interactive API docs are available at http://localhost:8000/docs.

### Frontend Setup

cd frontend
npm install
npm run dev

The frontend will run at http://localhost:5173.

### Environment Variables

Frontend (frontend/.env):

| Variable | Description | Example |
|---|---|---|
| VITE_API_BASE_URL | Backend API base URL | http://localhost:8000 |

## API Reference

### GET /health

Returns the API status. Response: { "status": "ok" }

### POST /predict

Predicts a house price based on property details.

Request body example:
{
  "location": "thane",
  "carpet_area_sqft": 650,
  "floor_num": 3,
  "bathroom": 2,
  "balcony": 1,
  "furnishing": "Semi-Furnished",
  "transaction": "Resale",
  "ownership": "Freehold",
  "facing": "East"
}

Response example:
{ "predicted_price": 5500000.0 }

## Model Performance

Two models were trained and compared on a held-out test set (20% of the cleaned data):

| Model | MAE (Rs) | RMSE (Rs) | R2 |
|---|---|---|---|
| Linear Regression | 4,708,418 | 8,883,850 | 0.578 |
| Random Forest (chosen) | 1,521,680 | 5,735,847 | 0.824 |

Random Forest was selected as the final model due to its significantly lower error and higher explanatory power, reflecting the non-linear relationships between property features and price.

## Running Tests

cd backend
pytest

## License

This project was built as a student learning exercise.

## Screenshots

### Prediction Form
![Form](docs/screenshots/form.png)

### Prediction Result
![Result](docs/screenshots/result.png)

### API Docs (Swagger UI)
![API Docs](docs/screenshots/api-docs.png)

