import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import bff from '../api/bff';

export default function Transactions() {
  const { id } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [error,        setError]        = useState(null);
  const [loading,      setLoading]      = useState(true);

  useEffect(() => {
    bff.get(`/api/accounts/${id}/transactions`)
      .then(res  => setTransactions(res.data.transactions))
      .catch(err => setError(err.response?.data?.error || 'Failed to load transactions'))
      .finally(()  => setLoading(false));
  }, [id]);

  return (
    <div>
      <h2>Transactions — {id}</h2>
      <Link to="/dashboard">← Back to Dashboard</Link>
      <hr />

      {loading && <p>Loading...</p>}
      {error   && <p style={{ color: 'red' }}>Error: {error}</p>}

      {transactions.map(txn => (
        <div key={txn.id} style={{ border: '1px solid #ccc', margin: '8px', padding: '8px' }}>
          <p>{txn.date} — {txn.description}</p>
          <p style={{ color: txn.amount > 0 ? 'green' : 'red' }}>
            {txn.amount > 0 ? '+' : ''}{txn.amount.toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  );
}
