import {
  CheckCircle2,
  CircleAlert,
  HelpCircle,
  Clock3,
  XCircle,
} from "lucide-react";

function StatusBadge({ status }) {
  const normalizedStatus = (
    status || "UNKNOWN"
  ).toUpperCase();

  const statusConfig = {
    // TRANSACTION STATUSES

    SUCCESS: {
      label: "SUCCESS",
      className: "status-success",
      icon: <CheckCircle2 size={15} />,
    },

    FAILED: {
      label: "FAILED",
      className: "status-failed",
      icon: <XCircle size={15} />,
    },

    PENDING: {
      label: "PENDING",
      className: "status-pending",
      icon: <Clock3 size={15} />,
    },


    // RECONCILIATION STATUSES

    MATCHED: {
      label: "MATCHED",
      className: "status-matched",
      icon: <CheckCircle2 size={15} />,
    },

    AMOUNT_MISMATCH: {
      label: "AMOUNT MISMATCH",
      className: "status-amount-mismatch",
      icon: <CircleAlert size={15} />,
    },

    MISSING_SETTLEMENT: {
      label: "MISSING SETTLEMENT",
      className: "status-missing-settlement",
      icon: <CircleAlert size={15} />,
    },


    // DEFAULT

    UNKNOWN: {
      label: "UNKNOWN",
      className: "status-unknown",
      icon: <HelpCircle size={15} />,
    },
  };

  const config =
    statusConfig[normalizedStatus] ||
    statusConfig.UNKNOWN;

  return (
    <span
      className={`status-badge ${config.className}`}
    >
      {config.icon}

      <span className="status-badge-text">
        {config.label}
      </span>
    </span>
  );
}

export default StatusBadge;