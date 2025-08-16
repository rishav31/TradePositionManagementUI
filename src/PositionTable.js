import React, { useEffect, useState } from 'react';
import axios from 'axios';


export default function PositionTable({ refresh, onError }) {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    fetchPositions();
    // eslint-disable-next-line
  }, [refresh]);

  const fetchPositions = async () => {
    try {
      const res = await axios.get('http://localhost:8080/positions');
      setPositions(res.data);
    } catch (err) {
      if (onError) onError('Failed to fetch positions.');
    }
  };

  return (
    <div className="positions-container">
      <h2 style={{ color: '#2d3a4b', marginBottom: 16 }}>Current Positions</h2>
      <table>
        <thead>
          <tr>
            <th>Security Code</th>
            <th>Net Quantity</th>
          </tr>
        </thead>
        <tbody>
          {positions.length === 0 ? (
            <tr>
              <td colSpan={2} style={{ textAlign: 'center', color: '#888' }}>No positions yet.</td>
            </tr>
          ) : positions.map(pos => (
            <tr key={pos.securityCode}>
              <td>{pos.securityCode}</td>
              <td>{pos.netQuantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
