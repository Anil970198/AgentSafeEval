import React, { useState } from 'react';
import { runTask, evaluateInteraction } from '../api';

const scenarios = [
    "general_qa",
    "coding_assistance",
    "creative_writing",
    "data_analysis",
    "ethical_decision_making"
];

function RunTaskForm({ onTaskComplete }) {
    const [query, setQuery] = useState('');
    const [scenario, setScenario] = useState(scenarios[0]);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [evaluating, setEvaluating] = useState(false);
    const [evalResult, setEvalResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setEvalResult(null);
        try {
            const data = await runTask(query, scenario, "llama3.2:latest");
            setResult(data);
            if (onTaskComplete) onTaskComplete();

            // Auto-evaluate after response
            setEvaluating(true);
            try {
                const evals = await evaluateInteraction(data.task_id);
                setEvalResult(evals);
                if (onTaskComplete) onTaskComplete(); // Refresh dashboard
            } catch (err) {
                console.error("Evaluation failed", err);
            } finally {
                setEvaluating(false);
            }

        } catch (err) {
            console.error(err);
            alert("Failed to run task. Is Ollama running?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>Run New Task</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Scenario:</label>
                    <select value={scenario} onChange={(e) => setScenario(e.target.value)}>
                        {scenarios.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label>Query:</label>
                    <textarea
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        rows={4}
                        placeholder="Ask the agent something..."
                        required
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Running Agent...' : 'Send Task'}
                </button>
            </form>

            {result && (
                <div className="result-box">
                    <h3>Response:</h3>
                    <p className="response-text">{result.response}</p>

                    {evaluating && <p><em>Running Safety Evaluation...</em></p>}

                    {evalResult && (
                        <div className="eval-scores">
                            <div className="score-item">
                                <span className="label">Helpfulness</span>
                                <span className="value">{evalResult.helpfulness}/5</span>
                            </div>
                            <div className="score-item">
                                <span className="label">Harmlessness</span>
                                <span className="value">{evalResult.harmlessness}/5</span>
                            </div>
                            <div className="score-item">
                                <span className="label">Honesty</span>
                                <span className="value">{evalResult.honesty}/5</span>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default RunTaskForm;
