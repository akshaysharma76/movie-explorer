import { useState, useEffect } from 'react'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import './App.css'

function App() {

  const [expenses, setExpense] = useState(() => {
    const saved = localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) : [];
  })
  useEffect(() =>{
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) =>{
    setExpense((prev) => [...prev, expense])
  }
  const deleteExpense = (id) =>{
      setExpense((prev) => prev.filter((item) => item.id != id))
  }

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0)

  return (
    <>
      <div className='app-container'>
        <h1>Expense Sheet</h1>
        < ExpenseForm onAddExpense={addExpense}/>
        <h3 className='total'>Total Expense: ₹{totalExpense.toFixed(2)}</h3>
        <ExpenseList expenses = {expenses} onDelete={deleteExpense}/>
      </div>
    </>
  )
}

export default App
