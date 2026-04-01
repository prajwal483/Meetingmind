import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 30000
});

export const analyseMeeting = (transcript, attendees) =>
  api.post('/analyse', { transcript, attendees });

export default api;
