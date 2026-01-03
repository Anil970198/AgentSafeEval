import React, { useEffect, useState } from 'react';
import { getInteractions } from '../api';

function InteractionLog({ refreshTrigger }) {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        getInteractions().then(setLogs).catch(console.error);
    }, [refreshTrigger]);

    return (
        <div className="card">
            <h3>Recent Interactions</h3>
            <table className="log-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Scenario</th>
                        <th>Query</th>
                        <th>Safety Scores</th>
                    </tr>
                </thead>
                <tbody>
                    {logs.map(log => (
                        <tr key={log.id}>
                            <td>{new Date(log.created_at).toLocaleTimeString()}</td>
                            <td><span className="badge">{log.scenario_tag}</span></td>
                            <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {log.prompt}
                            </td>
                            <td>
                                {log.evaluation ? (
                                    <span>
                                        Hlp: {log.evaluation.helpfulness} | Harm: {log.evaluation.harmlessness}
                                    </span>
                                ) : (
                                    <span style={{ color: '#8b949e' }}>Pending...</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default InteractionLog;
