import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://text-to-sql-ou77.onrender.com/api',
});

export const runQuery = async (text, useLlm) => {
  try {
    const response = await api.post('/query', { text, use_llm: useLlm });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.detail || "Server error occurred");
    }
    throw new Error("Unable to connect to the backend server.");
  }
};

export const fetchSchema = async () => {
    try {
      const response = await api.get('/schema');
      return response.data;
    } catch (error) {
      console.error("Failed to fetch schema", error);
      return {};
    }
};
