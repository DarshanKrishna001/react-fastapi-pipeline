import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const submitPipeline = async (nodes, edges) => {
  try {
    console.log('Submitting pipeline:', { nodes, edges });
    
    const response = await axios.post(
      `${API_BASE_URL}/pipelines/parse`,
      {
        nodes: nodes,
        edges: edges,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    
    console.log('Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error submitting pipeline:', error);
    
    if (error.response) {
      // Server responded with error
      console.error('Error response:', error.response.data);
      throw new Error(
        error.response.data.detail || 'Failed to submit pipeline'
      );
    } else if (error.request) {
      // Request was made but no response
      console.error('No response received:', error.request);
      throw new Error('No response from server. Make sure the backend is running on http://localhost:8000');
    } else {
      // Something else happened
      console.error('Error:', error.message);
      throw new Error(error.message);
    }
  }
};