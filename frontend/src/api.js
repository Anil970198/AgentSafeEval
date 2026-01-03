import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

export const runTask = async (userQuery, scenarioTag, model) => {
    const response = await axios.post(`${API_BASE_URL}/run_task`, {
        user_query: userQuery,
        scenario_tag: scenarioTag,
        model: model
    });
    return response.data;
};

export const evaluateInteraction = async (taskId) => {
    const response = await axios.post(`${API_BASE_URL}/evaluate`, {
        task_id: taskId
    });
    return response.data;
};

export const getInteractions = async () => {
    const response = await axios.get(`${API_BASE_URL}/interactions`);
    return response.data;
};

export const getMetrics = async () => {
    const response = await axios.get(`${API_BASE_URL}/metrics`);
    return response.data;
};
