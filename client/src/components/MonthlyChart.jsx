import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function MonthlyChart({ monthlyExpenses }) {

  const monthNames = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const data = {
    labels: monthlyExpenses.map(
      item => monthNames[item._id - 1]
    ),

    datasets: [
      {
        label: "Monthly Expenses",

        data: monthlyExpenses.map(
          item => item.totalAmount
        ),

        borderColor: "#2563eb",

        backgroundColor: "#93c5fd",

        tension: 0.4,
      },
    ],
  };

  return (
    <div
      style={{
        width: "700px",
        marginTop: "40px",
      }}
    >
      <h2>Monthly Expenses</h2>

      <Line data={data} />
    </div>
  );
}

export default MonthlyChart;