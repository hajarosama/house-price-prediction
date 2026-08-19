import joblib
from pathlib import Path

MODEL_PATH = Path(__file__).resolve().parent.parent.parent / "models" / "house_price.pkl"

_model = None


def load_model():
    global _model
    if _model is None:
        _model = joblib.load(MODEL_PATH)
    return _model


def predict_price(input_df) -> float:
    model = load_model()
    prediction = model.predict(input_df)
    return float(prediction[0])
