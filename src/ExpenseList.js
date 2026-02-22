function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return <p className="empty-message">No expenses yet. Add one above!</p>;
  }

  return (
    <div className="expense-list">
      <h2>Expenses</h2>
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-item">
          <div className="expense-details">
            <span className="expense-name">{expense.name}</span>
            <span className="expense-category">{expense.category}</span>
          </div>
          <div className="expense-right">
            <span className="expense-amount">₦{expense.amount.toLocaleString()}</span>
            <button onClick={() => onDeleteExpense(expense.id)} className="delete-btn">✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;