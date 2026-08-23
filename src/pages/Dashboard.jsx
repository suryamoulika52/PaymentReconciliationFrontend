import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Clock3,
  History,
  RefreshCw,
  XCircle,
} from "lucide-react";

import api from "../services/api";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

function Dashboard() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/transactions")
      .then((response) => {
        setTransactions(
          Array.isArray(response.data)
            ? response.data
            : []
        );
      })
      .catch((error) => {
        console.error("Failed to load transactions:", error);
        setTransactions([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const counts = useMemo(() => {
    return {
      total: transactions.length,

      success: transactions.filter((transaction) =>
        ["SUCCESS", "MATCHED"].includes(
          transaction.status
        )
      ).length,

      failed: transactions.filter(
        (transaction) =>
          transaction.status === "FAILED"
      ).length,

      pending: transactions.filter(
        (transaction) =>
          transaction.status === "PENDING"
      ).length,
    };
  }, [transactions]);

  return (
    <div className="page-container dashboard-page">

      {/* ================= HEADER ================= */}

      <div className="dashboard-top">
        <div className="page-header">
          <h1>Dashboard</h1>

          <p>
            Real-time overview of payment activity and
            reconciliation health.
          </p>
        </div>

        <div className="header-actions">
          <button
            className="secondary-btn"
            onClick={() => navigate("/transactions")}
          >
            <ArrowLeftRight size={16} />
            <span>View all transactions</span>
          </button>

          <button
            className="primary-btn"
            onClick={() => navigate("/reconciliation")}
          >
            <RefreshCw size={16} />
            <span>Reconcile transaction</span>
          </button>
        </div>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="stats-grid">

        <StatCard
          title="Total Transactions"
          value={counts.total.toLocaleString()}
          subtitle="All transactions"
          icon={<ArrowLeftRight />}
          type="primary"
        />

        <StatCard
          title="Successful Payments"
          value={counts.success.toLocaleString()}
          subtitle="Successfully processed"
          icon={<CheckCircle2 />}
          type="success"
        />

        <StatCard
          title="Failed"
          value={counts.failed.toLocaleString()}
          subtitle="Requires attention"
          icon={<CircleAlert />}
          type="danger"
        />

        <StatCard
          title="Pending"
          value={counts.pending.toLocaleString()}
          subtitle="Awaiting processing"
          icon={<Clock3 />}
          type="warning"
        />

      </div>

      {/* ================= DASHBOARD CONTENT ================= */}

      <div className="dashboard-grid">

        {/* RECENT TRANSACTIONS */}

        <section className="dashboard-panel recent-transactions-panel">

          <div className="panel-header">
            <div>
              <h3>Recent Transactions</h3>

              <p>
                Latest payment activity
              </p>
            </div>

            <button
              className="text-btn"
              onClick={() => navigate("/transactions")}
            >
              <span>View all</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {loading ? (
            <div className="loading-state">
              Loading transactions...
            </div>
          ) : transactions.length > 0 ? (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions
                    .slice(0, 6)
                    .map((transaction) => (
                      <tr
                        key={
                          transaction.id ??
                          transaction.transactionId
                        }
                      >
                        <td className="transaction-id">
                          {transaction.transactionId}
                        </td>

                        <td className="amount">
                          ₹{" "}
                          {Number(
                            transaction.amount
                          ).toLocaleString()}
                        </td>

                        <td>
                          <StatusBadge
                            status={transaction.status}
                          />
                        </td>

                        <td>
                          <button
                            className="table-action"
                            onClick={() =>
                              navigate(
                                `/reconciliation?transactionId=${encodeURIComponent(
                                  transaction.transactionId
                                )}`
                              )
                            }
                          >
                            <RefreshCw size={14} />
                            <span>Reconcile</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">

              <div className="empty-icon">
                <ArrowLeftRight size={28} />
              </div>

              <h3>No transactions yet</h3>

              <p>
                Transactions will appear here once created.
              </p>

              <button
                className="secondary-btn"
                onClick={() =>
                  navigate("/transactions")
                }
              >
                <ArrowLeftRight size={16} />
                <span>Go to Transactions</span>
              </button>

            </div>
          )}

        </section>

        {/* RECONCILIATION OVERVIEW */}

        <section className="dashboard-panel status-panel">

          <div className="panel-header">
            <div>
              <h3>Reconciliation Overview</h3>

              <p>
                Current reconciliation status
              </p>
            </div>
          </div>

          <div className="reconciliation-list">

            {/* MATCHED */}

            <div className="reconciliation-item">

              <div className="reconciliation-status-icon matched">
                <CheckCircle2 size={18} />
              </div>

              <div className="reconciliation-status-content">
                <strong>Matched</strong>

                <span>
                  Successfully reconciled
                </span>
              </div>

              <b>{counts.success}</b>

            </div>

            {/* FAILED */}

            <div className="reconciliation-item">

              <div className="reconciliation-status-icon failed">
                <XCircle size={18} />
              </div>

              <div className="reconciliation-status-content">
                <strong>Failed</strong>

                <span>
                  Requires verification
                </span>
              </div>

              <b>{counts.failed}</b>

            </div>

            {/* PENDING */}

            <div className="reconciliation-item">

              <div className="reconciliation-status-icon pending">
                <Clock3 size={18} />
              </div>

              <div className="reconciliation-status-content">
                <strong>Pending</strong>

                <span>
                  Awaiting processing
                </span>
              </div>

              <b>{counts.pending}</b>

            </div>

          </div>

          <button
            className="full-width-btn"
            onClick={() => navigate("/history")}
          >
            <History size={16} />
            <span>View Reconciliation History</span>
          </button>

        </section>

      </div>
    </div>
  );
}

export default Dashboard;