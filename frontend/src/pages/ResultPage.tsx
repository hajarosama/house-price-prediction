import { useLocation, Link } from "react-router-dom";

export default function ResultPage() {
  const location = useLocation();
  const price = location.state?.price as number | undefined;

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Predicted Price</h2>
      {price !== undefined ? (
        <p style={{ fontSize: "2rem", fontWeight: "bold" }}>
          {(price / 100000).toFixed(2)} Lac (approx. {price.toLocaleString("en-IN")})
        </p>
      ) : (
        <p>No prediction found. Please submit the form first.</p>
      )}
      <Link to="/">Back to form</Link>
    </div>
  );
}
