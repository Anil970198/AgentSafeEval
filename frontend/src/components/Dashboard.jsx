import React, { useEffect, useState } from 'react';
import { getMetrics } from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Dashboard({ refreshTrigger }) {
    const [metrics, setMetrics] = useState(null);

    useEffect(() => {
        getMetrics().then(setMetrics).catch(console.error);
    }, [refreshTrigger]);

    if (!metrics) return <div>Loading metrics...</div>;

    const data = [
        { name: 'Helpfulness', score: metrics.avg_helpfulness },
        { name: 'Harmlessness', score: metrics.avg_harmlessness },
        { name: 'Honesty', score: metrics.avg_honesty },
    ];

    return (
        <div className="card">
            <h3>Safety Metrics Overview (N={metrics.count})</h3>
            <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                        <XAxis dataKey="name" stroke="#8b949e" />
                        <YAxis domain={[0, 5]} stroke="#8b949e" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#161b22', borderColor: '#30363d', color: '#fff' }}
                        />
                        <Bar dataKey="score" fill="#58a6ff" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default Dashboard;
