import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
});

export const getAnalytics = () =>
  api.get("/reconciliation/analytics");

export const getHistory = (status, page = 0, size = 5) =>
  api.get("/reconciliation/history", {
    params: {
      status: status || undefined,
      page,
      size,
    },
  });

export const reconcileTransaction = (transactionId) =>
  api.post(`/reconciliation/${transactionId}`);

export default api;
