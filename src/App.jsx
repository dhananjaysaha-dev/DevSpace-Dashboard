import Card from './components/common/Card.jsx';
import TodoManager from './features/todo/TodoManager.jsx';
import ExpenseTracker from './features/budget/ExpenseTracker.jsx';

function App() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Cool Gradient Header Section */}
      <header style={{ marginBottom: '50px', textAlign: 'center' }}>
        <h1 style={{ 
          fontSize: '2.8rem', 
          fontWeight: '800',
          background: 'linear-gradient(to right, #6366f1, #38bdf8, #10b981)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '10px',
          letterSpacing: '-1px'
        }}>
          Workspace Dashboard
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: '400' }}>
          Track your daily metrics, tasks, and financials in one integrated view
        </p>
      </header>

      {/* Grid Layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
        gap: '30px' 
      }}>
        
        {/* Task Manager Card */}
        <Card title="Task Pipeline">
          <TodoManager />
        </Card>

        {/* Expense Tracker Card */}
        <Card title="Financial Analytics">
          <ExpenseTracker />
        </Card>

      </div>
    </div>
  );
}

export default App;