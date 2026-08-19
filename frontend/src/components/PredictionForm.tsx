import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { predictPrice } from "../api/predictionClient";
import type { PredictionRequest } from "../types/prediction";
import locationsData from "../../../notebooks/locations.json";

const locations: string[] = locationsData as string[];

export default function PredictionForm() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<PredictionRequest>({
    location: locations[0] || "other",
    carpet_area_sqft: 0,
    floor_num: 0,
    bathroom: 1,
    balcony: 0,
    furnishing: "Unfurnished",
    transaction: "Resale",
    ownership: "Freehold",
    facing: "East",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Math.max(0, Number(value)) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.carpet_area_sqft <= 0) {
      setError("Carpet area must be greater than 0.");
      return;
    }

    setLoading(true);
    try {
      const result = await predictPrice(form);
      navigate("/result", { state: { price: result.predicted_price } });
    } catch (err) {
      setError("Something went wrong. Please check the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>House Price Predictor</h2>

      <label>Location</label>
      <select name="location" value={form.location} onChange={handleChange}>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>

      <label>Carpet Area (sqft)</label>
      <input
        type="number"
        name="carpet_area_sqft"
        value={form.carpet_area_sqft}
        onChange={handleChange}
        min="0"
        required
      />

      <label>Floor Number</label>
      <input
        type="number"
        name="floor_num"
        value={form.floor_num}
        onChange={handleChange}
        min="0"
        required
      />

      <label>Bathrooms</label>
      <input
        type="number"
        name="bathroom"
        value={form.bathroom}
        onChange={handleChange}
        min="0"
        required
      />

      <label>Balconies</label>
      <input
        type="number"
        name="balcony"
        value={form.balcony}
        onChange={handleChange}
        min="0"
        required
      />

      <label>Furnishing</label>
      <select name="furnishing" value={form.furnishing} onChange={handleChange}>
        <option value="Furnished">Furnished</option>
        <option value="Semi-Furnished">Semi-Furnished</option>
        <option value="Unfurnished">Unfurnished</option>
      </select>

      <label>Transaction</label>
      <select name="transaction" value={form.transaction} onChange={handleChange}>
        <option value="New Property">New Property</option>
        <option value="Resale">Resale</option>
      </select>

      <label>Ownership</label>
      <input
        type="text"
        name="ownership"
        value={form.ownership}
        onChange={handleChange}
      />

      <label>Facing</label>
      <input
        type="text"
        name="facing"
        value={form.facing}
        onChange={handleChange}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Predicting..." : "Predict Price"}
      </button>
    </form>
  );
}
