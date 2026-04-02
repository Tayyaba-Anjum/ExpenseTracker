import React from "react";

const ExpenseList = ({
  expenses,
  deleteExpense,
  filterCategory,
  setFilterCategory,
}) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Expenses</h2>

      {/* 🔽 Filter Dropdown */}
      <select
        className="form-select mb-3"
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Rent">Rent</option>
        <option value="others">Others</option>
      </select>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Expense</th>
              <th>Amount (₹)</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.name}</td>
                <td>₹{exp.amount}</td>
                <td>{exp.category || "-"}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteExpense(exp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExpenseList;
