import SummaryCard from "../components/SummaryCard";
import { useEffect, useState } from "react";
import RecentTransactions from "../components/RecentTransactions";
import CategoryChart from "../components/CategoryChart";
import MonthlyChart from "../components/MonthlyChart";
import ExpenseForm from "../components/ExpenseForm";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import API from "../services/api";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));
  const [recentTransactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [monthlyExpenses, setMonthlyExpenses] = useState([]);
  const [summary, setSummary] = useState({
  balance: 0,
  totalIncome: 0,
  totalExpense: 0,
});
// delete function on transaction section
const deleteExpense = async (id) => {
  try {
    await API.delete(`/expenses/${id}`);

    // Refresh dashboard data
    fetchDashboardData();

  } catch (error) {
    console.log(error);
  }
};

  const fetchDashboardData = async (filter = "all") => {
  try {
    // Summary
    const summaryResponse = await API.get("/expenses/summary");
    setSummary(summaryResponse.data.summary);

    // Expenses (Filter Applied)
    const expenseResponse =
      filter === "all"
        ? await API.get("/expenses")
        : await API.get(`/expenses?filter=${filter}`);

    setTransactions(expenseResponse.data.expenses);

    // Category Chart
    const categoryResponse = await API.get("/expenses/categories");
    setCategories(categoryResponse.data.categories);

    // Monthly Chart
    const monthlyResponse = await API.get("/expenses/monthly");
    setMonthlyExpenses(monthlyResponse.data.monthlyExpenses);

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchDashboardData();
}, []);



  return (
<>
  <Navbar />

  <div className="dashboard-container">

      <h1 className="dashboard-title">
  Welcome, {user?.name}
</h1>

      <br />

      <div className="summary-container">

        <SummaryCard
          title=" TotalExpense"
          amount={summary.totalExpense}
          color="red"
        />

      </div>

<div className="section">
    <RecentTransactions transactions={recentTransactions}
    onDelete={deleteExpense} 
    onFilterChange={fetchDashboardData}
    />
</div>

<div className="section">
    <CategoryChart categories={categories}/>
</div>

<div className="section">
    <MonthlyChart monthlyExpenses={monthlyExpenses}/>
</div>

<ExpenseForm onExpenseAdded={fetchDashboardData} />

<footer
  style={{
    textAlign: "center",
    marginTop: "40px",
    padding: "20px",
    color: "#64748b",
    borderTop: "1px solid #e5e7eb",
  }}
>
  © Developed by <strong>Rizwan Khan</strong>
</footer>

</div>
</>
  );

}

export default Dashboard;