import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const initialState = {
  tradeId: '',
  version: '',
  securityCode: '',
  quantity: '',
  action: 'INSERT',
  direction: 'Buy',
};


export default function TransactionForm({ onSuccess, onError, editTx }) {

  const [form, setForm] = useState(initialState);
  // Populate form when editing
  useEffect(() => {
    if (editTx) {
      setForm({
        tradeId: editTx.tradeId?.toString() || '',
        version: editTx.version?.toString() || '',
        securityCode: editTx.securityCode || '',
        quantity: editTx.quantity?.toString() || '',
        action: 'UPDATE',
        direction: editTx.direction || 'Buy',
      });
    } else {
      setForm(initialState);
    }
  }, [editTx]);
  const [error, setError] = useState('');
  const lastTradeId = useRef('');

  // Auto-populate version when tradeId changes
  useEffect(() => {
    const tradeId = form.tradeId.trim();
    if (!tradeId || tradeId === lastTradeId.current) return;
    lastTradeId.current = tradeId;
    axios.get(`http://localhost:8080/transactions/latest-version?tradeId=${tradeId}`)
      .then(res => {
        const latest = res.data;
        setForm(f => ({ ...f, version: latest ? (Number(latest) + 1).toString() : '1' }));
      })
      .catch(() => setForm(f => ({ ...f, version: '1' })));
  }, [form.tradeId]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.tradeId || !form.version || !form.securityCode || !form.quantity) {
      setError('All fields are required.');
      if (onError) onError('All fields are required.');
      return;
    }
    // Validation: For INSERT, version must be 1
    if (form.action === 'INSERT' && String(form.version) !== '1') {
      setError('For INSERT, version must be 1.');
      if (onError) onError('For INSERT, version must be 1.');
      return;
    }
    try {
      await axios.post('http://localhost:8080/transactions', {
        tradeId: Number(form.tradeId),
        version: Number(form.version),
        securityCode: form.securityCode,
        quantity: Number(form.quantity),
        action: form.action,
        direction: form.direction,
      });
      setForm(initialState);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError('Failed to submit transaction.');
      if (onError) onError('Failed to submit transaction.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="tradeId">Trade ID</label>
        <input name="tradeId" id="tradeId" value={form.tradeId} onChange={handleChange} placeholder="e.g. 101" />
      </div>
      <div>
        <label htmlFor="version">Version</label>
        <input name="version" id="version" value={form.version} onChange={handleChange} placeholder="e.g. 1" readOnly />
      </div>
      <div>
        <label htmlFor="securityCode">Security Code</label>
        <input name="securityCode" id="securityCode" value={form.securityCode} onChange={handleChange} placeholder="e.g. REL" />
      </div>
      <div>
        <label htmlFor="quantity">Quantity</label>
        <input name="quantity" id="quantity" value={form.quantity} onChange={handleChange} placeholder="e.g. 100" />
      </div>
      <div>
        <label htmlFor="action">Action</label>
        <select name="action" id="action" value={form.action} onChange={handleChange}>
          <option value="INSERT">INSERT</option>
          <option value="UPDATE">UPDATE</option>
          <option value="CANCEL">CANCEL</option>
        </select>
      </div>
      <div>
        <label htmlFor="direction">Direction</label>
        <select name="direction" id="direction" value={form.direction} onChange={handleChange}>
          <option value="Buy">Buy</option>
          <option value="Sell">Sell</option>
        </select>
      </div>
      {/* {error && <div className="error">{error}</div>} */}
      <button type="submit">Submit Transaction</button>
    </form>
  );
}
