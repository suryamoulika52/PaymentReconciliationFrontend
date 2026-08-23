import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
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