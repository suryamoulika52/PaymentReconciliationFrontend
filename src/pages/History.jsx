// ======================================================
// IMPORTS
// ======================================================

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  CheckCircle2,
  CircleAlert,
  ListFilter,
  RefreshCw,
  XCircle,
} from "lucide-react";

import { getHistory } from "../services/api";
import StatusBadge from "../components/StatusBadge";


// ======================================================
// HISTORY COMPONENT
// ======================================================

function History() {

  const [params] = useSearchParams();

  // ====================================================
  // STATE
  // ====================================================

  const [status, setStatus] = useState(
    params.get("status") || ""
  );

  const [data, setData] = useState(null);

  // Spring pagination starts from 0
  const [page, setPage] = useState(0);

  const [loading, setLoading] = useState(false);

  const [refreshKey, setRefreshKey] = useState(0);


  // ====================================================
  // STATUS FILTER OPTIONS
  // ====================================================

  const statusFilters = [

    {
      value: "",
      label: "All",
      icon: <ListFilter size={16} />,
    },

    {
      value: "MATCHED",
      label: "Matched",
      icon: <CheckCircle2 size={16} />,
    },

    {
      value: "AMOUNT_MISMATCH",
      label: "Amount Mismatch",
      icon: <CircleAlert size={16} />,
    },

    {
      value: "MISSING_SETTLEMENT",
      label: "Missing Settlement",
      icon: <XCircle size={16} />,
    },

  ];


  // ====================================================
  // UPDATE STATUS FROM URL
  // ====================================================

  useEffect(() => {

    setStatus(
      params.get("status") || ""
    );

    setPage(0);

  }, [params]);


  // ====================================================
  // FETCH HISTORY
  // ====================================================

  useEffect(() => {

    let live = true;

    setLoading(true);

    getHistory(status, page, 5)

      .then((response) => {

        if (live) {
          setData(response.data);
        }

      })

      .catch((error) => {

        console.error(
          "Failed to load reconciliation history:",
          error
        );

      })

      .finally(() => {

        if (live) {
          setLoading(false);
        }

      });


    return () => {

      live = false;

    };

  }, [status, page, refreshKey]);


  // ====================================================
  // PREVIOUS BUTTON
  //
  // DESC ORDER:
  // Page 0 = newest records
  // Page 1 = older records
  //
  // Previous moves toward older records
  // ====================================================

  const handlePrevious = () => {

    if (data && !data.last) {

      setPage((currentPage) =>
        currentPage + 1
      );

    }

  };


  // ====================================================
  // NEXT BUTTON
  //
  // Moves back toward newer records
  // ====================================================

  const handleNext = () => {

    if (page > 0) {

      setPage((currentPage) =>
        currentPage - 1
      );

    }

  };


  // ====================================================
  // REFRESH
  // ====================================================

  const handleRefresh = () => {

    setRefreshKey(
      (value) => value + 1
    );

  };


  // ====================================================
  // UI
  // ====================================================

  return (

    <div className="page-container history-page">


      {/* ================================================
          PAGE HEADER
      ================================================= */}

      <div className="history-page-header">

        <div className="page-header">

          <div className="history-title-row">

            <div className="history-title-icon">

              <ListFilter size={21} />

            </div>


            <div>

              <h1>
                Reconciliation History
              </h1>

              <p>
                Review reconciliation results and investigate mismatches.
              </p>

            </div>

          </div>

        </div>


        <button
          className="secondary-btn history-refresh-btn"
          onClick={handleRefresh}
          disabled={loading}
        >

          <RefreshCw
            size={17}
            className={
              loading
                ? "spin-icon"
                : ""
            }
          />

          Refresh

        </button>

      </div>



      {/* ================================================
          STATUS FILTER
      ================================================= */}

      <section className="history-status-card">

        <div className="history-status-heading">

          <div>

            <h2>
              Filter by status
            </h2>

            <p>
              Choose a reconciliation status to narrow the results.
            </p>

          </div>

        </div>


        <div className="history-status-controls">

          {statusFilters.map((filter) => (

            <button

              key={filter.value || "ALL"}

              type="button"

              className={`
                history-status-control
                ${
                  status === filter.value
                    ? "active"
                    : ""
                }
              `}

              onClick={() => {

                setStatus(filter.value);

                // Go to newest page
                setPage(0);

              }}

            >

              {filter.icon}

              {filter.label}

            </button>

          ))}

        </div>

      </section>



      {/* ================================================
          HISTORY TABLE
      ================================================= */}

      <div className="table-card history-card">


        <div className="history-table-title">

          <div>

            <h2>
              Reconciliation Records
            </h2>

            <p>
              Detailed reconciliation activity for your payment transactions.
            </p>

          </div>

        </div>


        {loading ? (

          <div className="loading-state">

            Loading reconciliation history...

          </div>

        ) : (

          <div className="table-wrapper">

            <table>

              <thead>

                <tr>

                  <th>ID</th>

                  <th>Transaction ID</th>

                  <th>Settlement ID</th>

                  <th>Status</th>

                  <th>Reason</th>

                  <th>Reconciled At</th>

                </tr>

              </thead>


              <tbody>

                {data?.content?.length ? (

                  data.content.map((record) => (

                    <tr key={record.id}>

                      <td>
                        {record.id}
                      </td>


                      <td className="transaction-id">

                        {record.transactionId}

                      </td>


                      <td>

                        {record.settlementId || "—"}

                      </td>


                      <td>

                        <StatusBadge
                          status={
                            record.reconciliationStatus
                          }
                        />

                      </td>


                      <td className="history-reason">

                        {record.mismatchReason || "—"}

                      </td>


                      <td>

                        {record.reconciledAt
                          ? new Date(
                              record.reconciledAt
                            ).toLocaleString()
                          : "—"}

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="empty-table"
                    >

                      No reconciliation records found

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        )}

      </div>



      {/* ================================================
          PAGINATION
      ================================================= */}

      <div className="pagination history-pagination">


        {/* 
            PREVIOUS = OLDER RECORDS

            Page 0 → Page 1
            Page 1 → Page 2
        */}

        <button
          className="secondary-btn"
          onClick={handlePrevious}
          disabled={
            loading ||
            !data ||
            data.last
          }
        >

          Previous

        </button>



        {/* PAGE NUMBER */}

        <span>

          Page {data ? data.number + 1 : 1}

          {" "}of{" "}

          {data?.totalPages || 1}

        </span>



        {/*
            NEXT = NEWER RECORDS

            Page 2 → Page 1
            Page 1 → Page 0
        */}

        <button
          className="secondary-btn"
          onClick={handleNext}
          disabled={
            loading ||
            page === 0
          }
        >

          Next

        </button>


      </div>


    </div>

  );

}


export default History;