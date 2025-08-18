import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function TransactionList({ onEdit, onCancel }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:8080/transactions/all');
      setTransactions(res.data);
    } catch (err) {
      setError('Failed to fetch transactions.');
    }
    setLoading(false);
  };

  const handleEdit = (tx) => {
    if (onEdit) onEdit(tx);
  };

  const handleCancel = async (tx) => {
    if (!window.confirm('Are you sure you want to cancel this transaction?')) return;
    try {
      await axios.post('http://localhost:8080/transactions', {
        ...tx,
        action: 'CANCEL',
        version: tx.version + 1
      });
      fetchTransactions();
      if (onCancel) onCancel();
    } catch (err) {
      alert('Failed to cancel transaction.');
    }
  };

  if (loading) return <div>Loading transactions...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <table border="1" cellPadding="6" style={{ width: '100%', marginTop: 20 }}>
      <thead>
        <tr>
          <th>Trade ID</th>
          <th>Version</th>
          <th>Security Code</th>
          <th>Quantity</th>
          <th>Action</th>
          <th>Direction</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map(tx => (
          <tr key={tx.transactionId}>
            <td>{tx.tradeId}</td>
            <td>{tx.version}</td>
            <td>{tx.securityCode}</td>
            <td>{tx.quantity}</td>
            <td>{tx.action}</td>
            <td>{tx.direction}</td>
            <td>
              <button
                onClick={() => handleEdit(tx)}
                disabled={tx.action === 'CANCEL'}
                className="action-btn edit-btn"
                type="button"
              >Edit</button>
              <button
                onClick={() => handleCancel(tx)}
                disabled={tx.action === 'CANCEL'}
                className="action-btn cancel-btn"
                type="button"
                style={{ marginLeft: 8 }}
              >Cancel</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
