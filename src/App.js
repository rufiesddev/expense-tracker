import { useState } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import ExpenseTotal from './ExpenseTotal';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('All');

  function handleAddExpense(expense) {
    setExpenses([...expenses, expense]);
  }

  function handleDeleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  const filteredExpenses = filter === 'All'
    ? expenses
    : expenses.filter((expense) => expense.category === filter);

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <ExpenseForm onAddExpense={handleAddExpense} />

      <div className="filter-bar">
        {['All', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'].map((cat) => (
          <button
            key={cat}
            className={filter === cat ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ExpenseTotal expenses={expenses} />
      <ExpenseList expenses={filteredExpenses} onDeleteExpense={handleDeleteExpense} />
    </div>
  );
}

export default App;
