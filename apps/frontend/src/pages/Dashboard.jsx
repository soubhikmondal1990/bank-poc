import { useState, useEffect } from 'react';
import { Link }    from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import bff         from '../api/bff';

export default function Dashboard() {
  const { user, logout, can } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [transfer, setTransfer] = useState({ fromAccountId: '', toAccountId: '', amount: '' });
  const [result,   setResult]   = useState(null);
  const [error,    setError]    = useState(null);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    bff.get('/api/accounts')
      .then(res  => setAccounts(res.data.accounts))
      .catch(err => setError(err.response?.data?.error || 'Failed to load accounts'))
      .finally(()  => setLoading(false));
  }, []);

  const handleTransfer = async () => {
    try {
      setResult(null);
      setError(null);
      const res = await bff.post('/api/accounts/transfer', {
        fromAccountId: transfer.fromAccountId,
        toAccountId:   transfer.toAccountId,
        amount:        parseFloat(transfer.amount),
      });
      setResult(res.data.message);
    } catch (err) {
      setError(err.response?.data?.error || 'Transfer failed');
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p><strong>Name:</strong>  {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <button onClick={logout}>Logout</button>

      <hr />
      <h2>Accounts</h2>
      {loading && <p>Loading accounts...</p>}
      {error   && <p style={{ color: 'red' }}>{error}</p>}

      {accounts.map(acc => (
        <div key={acc.id} style={{ border: '1px solid #ccc', margin: '8px', padding: '8px' }}>
          <p><strong>{acc.type}</strong> — {acc.currency} {acc.balance.toFixed(2)}</p>
          {can('read:transactions') && (
            <Link to={`/accounts/${acc.id}/transactions`}>View Transactions →</Link>
          )}
        </div>
      ))}

      {/* Transfer form — only shown if user has write:accounts */}
      {can('write:accounts') ? (
        <div style={{ marginTop: '24px' }}>
          <h2>Transfer Funds</h2>
          <div>
            <select onChange={e => setTransfer(t => ({ ...t, fromAccountId: e.target.value }))}>
              <option value="">From account</option>
              {accounts.map(a => <option key={a.id} value={a.id}>{a.type} — {a.balance.toFixed(2)}</option>)}
            </select>
          </div>
          <div>
            <select onChange={e => setTransfer(t => ({ ...t, toAccountId: e.target.value }))}>
              <option value="">To account</option>
              {accounts.map(a => <option key={a.id} value={a.id}>{a.type} — {a.balance.toFixed(2)}</option>)}
            </select>
          </div>
          <div>
            <input
              type="number"
              placeholder="Amount"
              onChange={e => setTransfer(t => ({ ...t, amount: e.target.value }))}
            />
          </div>
          <button onClick={handleTransfer}>Submit Transfer</button>
          {result && <p style={{ color: 'green' }}>{result}</p>}
          {error  && <p style={{ color: 'red'   }}>{error}</p>}
        </div>
      ) : (
        <p style={{ color: 'grey', marginTop: '24px' }}>
          ⛔ You do not have permission to make transfers.
        </p>
      )}
    </div>
  );
}
