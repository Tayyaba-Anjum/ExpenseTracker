import React, {useState, useEffect} from 'react'
import Heading from './Components/Heading'
import Form from './Components/Form'
import ExpenseList from './Components/List'
import Total from './Components/Total'
import PieChart from './Components/PieChart'
import BudgetAI from './Components/BudgetAI'

const App = () => {

  const [expenses,setExpenses]=useState([])
  const [expenseName, setExpenseName] = useState("");
  const [amount,setAmount]=useState("")
  const [date,setDate]=useState("")
  const [category,setCategory]=useState("")
  const [filterCategory, setFilterCategory] = useState("All");
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/expenses")
      .then((res) => res.json())
      .then((data) => setExpenses(data));
  }, []);

  const addExpense = (e) => {
    e.preventDefault();

    const newExpense = {
      name: expenseName,
      amount,
      category,
    };

    fetch("http://127.0.0.1:5000/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newExpense),
    })
      .then(() => fetch("http://127.0.0.1:5000/expenses"))
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .then(() => setAmount(""))
      .then(() => setExpenseName(""))
      .then(() => setCategory(""))
      .then(() => setDate(""));
  };

  const calculateTotal = () => {
    return expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  };

  const deleteExpense = (id) => {
    fetch(`http://127.0.0.1:5000/expenses/${id}`, {
      method: "DELETE",
    })
      .then(() => fetch("http://127.0.0.1:5000/expenses"))
      .then((res) => res.json())
      .then((data) => setExpenses(data));
  };

  const getAdvice = () => {
    setLoading(true);

    fetch("http://127.0.0.1:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expenses }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.advice) {
          setAdvice(data.advice);
        } else {
          setAdvice("Error getting advice");
          console.log(data.error);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setAdvice("Server error");
        setLoading(false);
      });
  };

  const filteredExpenses =
    filterCategory === "All"
      ? expenses
      : expenses.filter((exp) => exp.category === filterCategory);
  return (
    <>
      <Heading />
      <Form
        expenseName={expenseName}
        setExpenseName={setExpenseName}
        amount={amount}
        setAmount={setAmount}
        date={date}
        setDate={setDate}
        category={category}
        setCategory={setCategory}
        addExpense={addExpense}
      ></Form>
      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />
      <Total total={calculateTotal()}></Total>
      <PieChart expenses={expenses}></PieChart>
      <BudgetAI getAdvice={getAdvice} advice={advice} loading={loading}></BudgetAI>
    </>
  );
}

export default App
