import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import bff from '../api/bff';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [error,    setError]    = useState(null);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    bff.get('/api/accounts')
      .then(res  => setAccounts(res.data.accounts))
      .catch(err => setError(err.response?.data?.error || 'Failed to load accounts'))
      .finally(()  => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <p><strong>Name:</strong>  {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <button onClick={logout}>Logout</button>

      <hr />
      <h2>Accounts</h2>

      {loading && <p>Loading accounts...</p>}
      {error   && <p style={{ color: 'red' }}>Error: {error}</p>}

      {accounts.map(acc => (
        <div key={acc.id} style={{ border: '1px solid #ccc', margin: '8px', padding: '8px' }}>
          <p><strong>{acc.type}</strong> — {acc.currency} {acc.balance.toFixed(2)}</p>
          <Link to={`/accounts/${acc.id}/transactions`}>View Transactions →</Link>
        </div>
      ))}
    </div>
  );
}