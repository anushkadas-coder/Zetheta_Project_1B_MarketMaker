import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function App() {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({ mid_price: 100, inventory: 0, pnl: 0, bid: 0, ask: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get('http://127.0.0.1:5000/tick')
        .then(res => {
          setStats(res.data);
          setData(prev => [...prev.slice(-20), { time: new Date().toLocaleTimeString(), ...res.data }]);
        })
        .catch(err => console.log("Backend not running..."));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ backgroundColor: '#0f172a', color: 'white', minHeight: '100vh', padding: '20px', fontFamily: 'monospace' }}>
      <h1 style={{ color: '#38bdf8' }}>📊 Algorithmic Market Maker (Avellaneda-Stoikov)</h1>
      
      {/* Metrics Row */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '15px', borderRadius: '8px', border: '1px solid #334155' }}>
          <h4>💰 Real-time P&L</h4>
          <h2 style={{ color: stats.pnl >= 0 ? '#10b981' : '#f87171' }}>${stats.pnl}</h2>
        </div>
        <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '15px', borderRadius: '8px', border: '1px solid #334155' }}>
          <h4>📦 Inventory</h4>
          <h2 style={{ color: '#facc15' }}>{stats.inventory} units</h2>
        </div>
        <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '15px', borderRadius: '8px', border: '1px solid #334155' }}>
          <h4>⚖️ Current Spread</h4>
          <p>Bid: ${stats.bid} | Ask: ${stats.ask}</p>
        </div>
      </div>

      {/* Main Chart */}
      <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '10px', height: '400px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis domain={['auto', 'auto']} stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
            <Legend />
            <Line type="monotone" dataKey="mid_price" stroke="#38bdf8" name="Mid Price" dot={false} />
            <Line type="step" dataKey="bid" stroke="#10b981" name="Bid" dot={false} strokeDasharray="5 5" />
            <Line type="step" dataKey="ask" stroke="#f87171" name="Ask" dot={false} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: '20px', color: '#94a3b8' }}>
        <p><strong>Logic:</strong> When inventory is positive, the Bid/Ask shift lower to encourage selling. When negative, they shift higher to encourage buying.</p>
      </div>
    </div>
  );
}

export default App;