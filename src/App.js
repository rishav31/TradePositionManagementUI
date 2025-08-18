import React, { useState } from 'react';
import './App.css';
import TransactionForm from './TransactionForm';
import PositionTable from './PositionTable';
import MessageBox from './MessageBox';
import TransactionList from './TransactionList';

function App() {
  const [refresh, setRefresh] = useState(0);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [editTx, setEditTx] = useState(null);

  const showInfo = text => setMsg({ type: 'info', text });
  const showError = text => setMsg({ type: 'error', text });
  const hideMsg = () => setMsg({ type: '', text: '' });

  return (
    <div className="App">
      <h1>Position Management</h1>
      <MessageBox type={msg.type} message={msg.text} onClose={hideMsg} />
      <TransactionForm 
        onSuccess={() => {
          setRefresh(r => r + 1);
          setEditTx(null);
          showInfo('Transaction submitted successfully!');
        }}
        onError={showError}
        editTx={editTx}
      />
      <TransactionList 
        key={refresh}
        onEdit={tx => setEditTx(tx)}
        onCancel={() => setRefresh(r => r + 1)}
      />
      <PositionTable refresh={refresh} onError={showError} />
    </div>
  );
}

export default App;
