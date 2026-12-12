export default function QuantityControl({ value, onChange }) {
  return (
    <div className="qty" role="group" aria-label="Quantity">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">−</button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(value + 1)} disabled={value >= 99} aria-label="Increase quantity">+</button>
    </div>
  );
}
