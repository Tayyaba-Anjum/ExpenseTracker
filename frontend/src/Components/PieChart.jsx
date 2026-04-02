import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ expenses }) => {
  if (expenses.length === 0) return null;

  // Unique categories
  const categories = [...new Set(expenses.map((e) => e.category))];

  // Total per category
  const dataPerCategory = categories.map((cat) =>
    expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + Number(e.amount), 0),
  );

  // Dynamic colors for categories
  const colors = [
    "#FF6384",
    "#36A2EB",
    "#FFCE56",
    "#4BC0C0",
    "#9966FF",
    "#FF9F40",
    "#C9CBCF",
  ];
  const backgroundColor = categories.map((_, i) => colors[i % colors.length]);

  const data = {
    labels: categories,
    datasets: [
      {
        data: dataPerCategory,
        backgroundColor,
        hoverOffset: 10,
      },
    ],
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "30px auto", // centers horizontally
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        textAlign: "center", // centers title
      }}
    >
      <h3>Spending by Category</h3>
      <Pie data={data} options={{ maintainAspectRatio: true }} />
    </div>
  );
};

export default PieChart;
