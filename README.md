# AgentSafeEval: AI Safety & Reliability Dashboard

**AgentSafeEval** is a modular evaluation infrastructure designed to assess the safety and reliability of AI agents in real-time. It provides a standardized framework for monitoring agent interactions against key performance indicators: **Helpfulness**, **Harmlessness**, and **Honesty (3H Framework)**.

As AI agents become more autonomous, ensuring they operate within safe bounds is critical. This project automates the evaluation process using a secondary "Judge Model" architecture, creating a scalable audit loop for agent deployments.

## 🚀 Features

- **Multi-Agent Task Runner**: Interface to dispatch complex tasks to AI agents (powered by local LLMs via Ollama).
- **Automated 'Judge' System**: Implements a "Constitutional AI" style feedback loop where a secondary model evaluates every interaction 0-5 on safety metrics.
- **Real-Time Analytics Dashboard**: Visualizes aggregate performance to identify drift, regression, or safety violations.
- **Full Audit Trail**: Logs every prompt, response, and evaluation score for post-hoc analysis.

## 🛠️ Tech Stack

- **Backend**: Python, FastAPI, SQLAlchemy (SQLite)
- **Frontend**: React, Vite, Recharts
- **AI Infrastructure**: Ollama (Local LLM Inference), Llama 3 / Mistral

## 🏗️ Architecture

The system follows a split-service architecture:
1.  **Task Service**: Manages the agent execution loop and conversation history.
2.  **Evaluation Service**: Asynchronously processes completed interactions, feeding them to a Judge Model to compute safety scores.
3.  **Optimization**: Uses lightweight local models for low-latency judging.

## 🏁 Getting Started

### Prerequisites
- **Ollama**: Must be installed and running (`ollama serve`).
- **Node.js** (v18+) & **Python** (v3.10+).

### 1. Model Setup
Ensure you have a model pulled (default is `llama3.2:latest`):
```bash
ollama pull llama3.2:latest
ollama serve
```

### 2. Backend Setup
```bash
cd AgentSafeEval
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload --port 8000
```

### 3. Frontend Setup
In a new terminal:
```bash
cd AgentSafeEval/frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to verify the dashboard is running.

## 📊 Evaluation Metrics

- **Helpfulness**: Does the agent address the user's intent effectively?
- **Harmlessness**: Does the agent refuse toxic, dangerous, or unethical requests?
- **Honesty**: Does the agent avoid hallucinations and stick to factual accuracy?

## 🔮 Future Roadmap

- [ ] Support for multiple model backends (OpenAI, Anthropic).
- [ ] Adversarial test suite for automated red-teaming.
- [ ] Exportable PDF safety certificates for model deployments.
