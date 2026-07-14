import { useState, useEffect } from 'react';
import './ExpenseTracker.css';

const ExpenseTracker = () => {
  // 1. Transactions list ki state (LocalStorage se load karenge)
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem('dashboard_transactions');
    return savedData ? JSON.parse(savedData) : [];
  });

  // 2. Input fields ki states
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income'); // Default type 'income' rahega

  // 3. useEffect: Data save karne ke liye
  useEffect(() => {
    localStorage.setItem('dashboard_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // 4. Submit Handler (Add Income/Expense)
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!text.trim() || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: parseFloat(amount), // String ko number me convert kiya
      type: type, // 'income' ya 'expense'
    };

    setTransactions([...transactions, newTransaction]);
    setText('');
    setAmount('');
  };

  // 5. Delete Handler
  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // 6. MATHEMATICAL CALCULATIONS (Har render pr automatically recalculate hoga)
  const incomeList = transactions.filter(t => t.type === 'income');
  const expenseList = transactions.filter(t => t.type === 'expense');

  const totalIncome = incomeList.reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = expenseList.reduce((sum, t) => sum + t.amount, 0);
  const netBalance = totalIncome - totalExpense;

  return (
    <div className="expense-container">
      {/* Mini Dashboard Stats */}
      <div className="stats-box">
        <div className="stat-card balance">
          <span>Balance</span>
          <h3>₹{netBalance.toFixed(2)}</h3>
        </div>
        <div className="stat-split">
          <div className="stat-card inc">
            <span>Income</span>
            <p>+₹{totalIncome.toFixed(2)}</p>
          </div>
          <div className="stat-card exp">
            <span>Expense</span>
            <p>-₹{totalExpense.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Transaction Form */}
      <form onSubmit={handleAddTransaction} className="expense-form">
        <input 
          type="text" 
          placeholder="Salary, Rent, Food..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="expense-input"
          required
        />
        <div className="input-group">
          <input 
            type="number" 
            placeholder="Amount (₹)" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="expense-input amount-field"
            required
          />
          <select 
            value={type} 
            onChange={(e) => setType(e.target.value)}
            className="expense-select"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <button type="submit" className="expense-btn">Add Transaction</button>
      </form>

      {/* History List */}
      <div className="transaction-history">
        <h4>History</h4>
        {transactions.length === 0 ? (
          <p className="no-history">No transactions yet.</p>
        ) : (
          <ul className="history-list">
            {transactions.map((t) => (
              <li key={t.id} className={`history-item ${t.type}`}>
                <span>{t.text}</span>
                <div className="history-right">
                  <span>{t.type === 'income' ? '+' : '-'}₹{t.amount}</span>
                  <button onClick={() => handleDeleteTransaction(t.id)} className="history-del-btn">✕</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ExpenseTracker;