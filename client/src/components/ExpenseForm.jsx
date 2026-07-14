import { useState } from "react";
import API from "../services/api";

function ExpenseForm({ onExpenseAdded }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "Expense",
    category: "",
    note: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/expenses", formData);

      alert("Expense Added Successfully!");

      if (onExpenseAdded) {
  onExpenseAdded();
}

      setFormData({
        title: "",
        amount: "",
        type: "Expense",
        category: "",
        note: "",
        date: "",
      });

      if (onExpenseAdded) {
        onExpenseAdded();
      }

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option>Expense</option>
          <option>Income</option>
        </select>

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          name="note"
          placeholder="Note"
          value={formData.note}
          onChange={handleChange}
        />

        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button type="submit">
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;