import React from 'react'

const Form = ({
  expenseName,
  setExpenseName,
  amount,
  setAmount,
  addExpense,
  date,
  setDate,
  category,
  setCategory
}) => {
  return (
    <div>
      <form className="row" onSubmit={addExpense}>
        <div className="mb-3 col-2">
          <label htmlFor="Expense" className="form-label">
            Expense
          </label>
          <input
            type="text"
            className="form-control"
            id="Expense"
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
          />
        </div>
        <div className="mb-3 col-2">
          <label htmlFor="Amount" className="form-label">
            Amount
          </label>
          <input
            type="number"
            className="form-control"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="mb-3 col-2">
          <label htmlFor="Expense" className="form-label">
            Category
          </label>
          <input
            type="text"
            className="form-control"
            id="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div className="mb-3 col-3">
          <label htmlFor="Date" className="form-label">
            Date
          </label>
          <input
            type="date"
            className="form-control"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary col-2 btn-sm mt-4"
          style={{
            paddingTop: "0.2rem",
            paddingBottom: "0.2rem",
            height: "40px",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form
