function SummaryCard({ title, amount, color }) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "220px",
        textAlign: "center",
      }}
    >
      <h3>{title}</h3>

      <h2>₹ {amount}</h2>
    </div>
  );
}

export default SummaryCard;