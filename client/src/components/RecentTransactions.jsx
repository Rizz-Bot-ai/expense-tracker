import { useState } from "react";
function RecentTransactions({ transactions, onDelete, onFilterChange }) {
  const [filter, setFilter] = useState("all");

  // Function to format date
  const formatDate = (date) => {
    const transactionDate = new Date(date);
    const today = new Date();

    // Remove time for comparison
    const todayOnly = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const transOnly = new Date(
      transactionDate.getFullYear(),
      transactionDate.getMonth(),
      transactionDate.getDate()
    );

    const difference =
      (todayOnly - transOnly) / (1000 * 60 * 60 * 24);

    if (difference === 0) return "Today";
    if (difference === 1) return "Yesterday";

    return transactionDate.toLocaleDateString("en-IN");
  };

  return (
    <div
      style={{
        marginTop: "40px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <h2>Recent Transactions</h2>
<div
  style={{
    margin: "15px 0",
  }}
>
  <select
    value={filter}
    onChange={(e) => {
      setFilter(e.target.value);
      onFilterChange(e.target.value);
    }}
    style={{
      padding: "8px",
      borderRadius: "6px",
    }}
  >
    <option value="all">All</option>
    <option value="today">Today</option>
    <option value="7days">Last 7 Days</option>
    <option value="30days">Last 30 Days</option>
    <option value="month">This Month</option>
  </select>
</div>
      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
  <tr
    style={{
      background: "#2563eb",
      color: "#fff",
    }}
  >
    <th style={{ padding: "12px" }}>Date</th>
    <th style={{ padding: "12px" }}>Title</th>
    <th style={{ padding: "12px" }}>Amount</th>
    <th style={{ padding: "12px" }}>Action</th>
  </tr>
</thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td
                colSpan="3"
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                No Transactions Found
              </td>
            </tr>
          ) : (
            transactions.map((item) => (
              <tr key={item._id}>
  <td style={{ padding: "12px" }}>
    {formatDate(item.date)}
  </td>

  <td style={{ padding: "12px" }}>
    {item.title}
  </td>

  <td
    style={{
      padding: "12px",
      fontWeight: "bold",
      color: item.type === "Income" ? "green" : "red",
    }}
  >
    ₹ {item.amount}
  </td>

  <td style={{ padding: "12px" }}>
    <button
      onClick={() => {
        if (window.confirm("Delete this expense?")) {
          onDelete(item._id);
        }
      }}
      style={{
        background: "red",
        color: "white",
        border: "none",
        padding: "6px 12px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      Delete
    </button>
  </td>
</tr> 
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTransactions;
