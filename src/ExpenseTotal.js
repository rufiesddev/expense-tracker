function ExpenseTotal({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  return (
    <div className="expense-total">
      <h2>Summary</h2>
      <p className="total-amount">Total: ₦{total.toLocaleString()}</p>
      <div className="category-breakdown">
        {Object.entries(categoryTotals).map(([category, amount]) => (
          <div key={category} className="category-item">
            <span>{category}</span>
            <span>₦{amount.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpenseTotal;