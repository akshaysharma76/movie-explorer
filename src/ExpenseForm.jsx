import { useState, useEffect, useRef } from 'react'

function ExpenseForm({onAddExpense}) {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const titleRef =useRef();

  const handleSubmit = (e) =>{
      e.preventDefault();
      if(!title || !amount ) return alert("Please Fill all fields!")

        const newExpense = {
            id: Date.now(),
            title,
            amount: parseFloat(amount)
        }

        onAddExpense(newExpense)
        setTitle("")
        setAmount("")
        titleRef.current.focus();

  }
  return (
    <>
        <form className='expense-form' onSubmit={handleSubmit}>
          <input type="text" ref={titleRef} onChange={(e) => setTitle(e.target.value)} placeholder='Expense Title' value={title} />
          <input type="number" onChange={(e) => setAmount(e.target.value)} placeholder='Amount ' value={amount} />
          <button type='submit'>Add Expense</button>
        </form>
    </>
  )
}

export default ExpenseForm