import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function CategoryChart({ categories }) {

  const data = {
    labels: categories.map(item => item._id),

    datasets: [
      {
        label: "Expenses",

        data: categories.map(item => item.totalAmount),

        backgroundColor: [
          "#3B82F6",
          "#10B981",
          "#EF4444",
          "#F59E0B",
          "#8B5CF6",
          "#EC4899",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        width: "400px",
        marginTop: "40px",
      }}
    >
      <h2>Category Analytics</h2>

      <Pie data={data} />
    </div>
  );
}

export default CategoryChart;