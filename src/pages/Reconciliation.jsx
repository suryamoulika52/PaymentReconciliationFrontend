// ======================================================
// IMPORTS
// ======================================================

import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  GitCompareArrows,
  RefreshCw,
  Search,
  ArrowRight,
} from "lucide-react";

import api from "../services/api";
import StatusBadge from "../components/StatusBadge";



// ======================================================
// RECONCILIATION COMPONENT
// ======================================================

function Reconciliation() {

  // ======================================================
  // URL SEARCH PARAMS
  // ======================================================

  const [params] = useSearchParams();


  // ======================================================
  // STATE
  // ======================================================

  const [transactionId, setTransactionId] = useState(
    params.get("transactionId") || ""
  );

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");


  // ======================================================
  // HANDLE RECONCILIATION
  // ======================================================

  const handleReconciliation = async () => {

    // ------------------------------------------------------
    // VALIDATE TRANSACTION ID
    // ------------------------------------------------------

    if (!transactionId.trim()) {
      setError("Please enter a transaction ID.");
      setResult(null);
      return;
    }


    // ------------------------------------------------------
    // API CALL
    // ------------------------------------------------------

    try {

      setLoading(true);
      setError("");
      setResult(null);

      const response = await api.post(
        `/reconciliation/${transactionId.trim()}`
      );

      setResult(response.data);

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Failed to reconcile transaction."
      );

    } finally {

      setLoading(false);

    }

  };


  // ======================================================
  // HANDLE ENTER KEY
  // ======================================================

  const handleKeyDown = (event) => {

    if (event.key === "Enter" && !loading) {
      handleReconciliation();
    }

  };


  // ======================================================
  // UI
  // ======================================================

  return (

    <main className="reconciliation-page">


      {/* =================================================
          PAGE HEADER
      ================================================= */}

   


      {/* =================================================
          MAIN RECONCILIATION CARD
      ================================================= */}

      <section className="reconciliation-card">


        {/* ===============================================
            CARD INTRODUCTION
        ================================================ */}

        <div className="reconciliation-card-intro">


          {/* LEFT CONTENT */}

          <div className="reconciliation-card-info">

            <div className="reconciliation-icon">
              <GitCompareArrows size={30} />
            </div>

            <div>

              <span className="reconciliation-label">
                TRANSACTION CHECK
              </span>

              <h2>
                Run reconciliation
              </h2>

              <p>
                Enter the transaction ID to compare the payment
                transaction with its corresponding settlement record.
              </p>

            </div>

          </div>


         

        </div>


        {/* ===============================================
            FORM SECTION
        ================================================ */}

        <div className="reconciliation-form-section">

          <label htmlFor="transactionId">
            Transaction ID
          </label>


          <div className="reconciliation-form">

            {/* INPUT */}

            <div className="reconciliation-input-wrapper">

              <Search
                size={18}
                className="reconciliation-search-icon"
              />

              <input
                id="transactionId"
                type="text"
                value={transactionId}
                onChange={(event) => {
                  setTransactionId(event.target.value);
                  setError("");
                }}
                onKeyDown={handleKeyDown}
                placeholder="Enter transaction ID, e.g. TXN001"
                disabled={loading}
              />

            </div>


            {/* BUTTON */}

            <button
              type="button"
              className="reconciliation-button"
              onClick={handleReconciliation}
              disabled={loading}
            >

              {loading ? (

                <>
                  <RefreshCw
                    size={18}
                    className="spin-icon"
                  />

                  Reconciling...

                </>

              ) : (

                <>
                  <GitCompareArrows size={18} />

                  <span>
                    Reconcile
                  </span>

                  <ArrowRight size={16} />

                </>

              )}

            </button>

          </div>


          {/* HELPER TEXT */}

          <p className="reconciliation-helper-text">
            You can find the transaction ID on the Transactions page.
          </p>

        </div>


        {/* =================================================
            ERROR MESSAGE
        ================================================= */}

        {error && (

          <div className="reconciliation-error">

            <strong>
              Unable to continue
            </strong>

            <span>
              {error}
            </span>

          </div>

        )}


        {/* =================================================
            RECONCILIATION RESULT
        ================================================= */}

        {result && (

          <section className="reconciliation-result">


            {/* RESULT HEADER */}

            <div className="reconciliation-result-header">

              <div>

                <span className="result-label">
                  RECONCILIATION RESULT
                </span>

                <h3>
                  Transaction processed
                </h3>

              </div>

              <StatusBadge
                status={result.status}
              />

            </div>


            {/* RESULT DETAILS */}

            <div className="reconciliation-result-grid">


              {/* TRANSACTION ID */}

              <div className="result-item">

                <span>
                  Transaction ID
                </span>

                <strong>
                  {result.transactionId}
                </strong>

              </div>


              {/* RECONCILIATION DETAILS */}

              <div className="result-item">

                <span>
                  Reconciliation Details
                </span>

                <strong>
                  {result.reason ||
                    "No mismatch detected"}
                </strong>

              </div>

            </div>

          </section>

        )}

      </section>

    </main>

  );

}

export default Reconciliation;