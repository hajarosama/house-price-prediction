import pandas as pd
import json
from pathlib import Path

LOCATIONS_PATH = Path(__file__).resolve().parent.parent.parent / "locations.json"
with open(LOCATIONS_PATH) as f:
    ALLOWED_LOCATIONS = set(json.load(f))


def build_input_dataframe(request) -> pd.DataFrame:
    location = request.location if request.location in ALLOWED_LOCATIONS else "other"

    row = {
        "carpet_area_sqft": request.carpet_area_sqft,
        "floor_num": request.floor_num,
        "bathroom_num": request.bathroom,
        "balcony_num": request.balcony,
        "location_grouped": location,
        "Furnishing": request.furnishing,
        "Transaction": request.transaction,
        "Ownership": request.ownership,
        "facing": request.facing,
    }

    return pd.DataFrame([row])
