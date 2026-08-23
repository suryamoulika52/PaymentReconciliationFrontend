import { useEffect, useState } from "react";

import {
  Plus,
  RefreshCw,
  Search,
  ArrowUpDown,
  CheckCircle2,
  Clock3,
  XCircle,
} from "lucide-react";

import api from "../services/api";


function Transactions() {

  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");


  const [formData, setFormData] = useState({

    transactionId: "",

    customerId: "",

    amount: "",

    currency: "INR",

    paymentMethod: "UPI",

    status: "SUCCESS",

  });


  // ==========================================
  // FETCH TRANSACTIONS
  // ==========================================

  const fetchTransactions = async () => {

    try {

      setLoading(true);

      const response =
        await api.get("/transactions");


      setTransactions(

        Array.isArray(response.data)

          ? response.data

          : []

      );


      setError("");


    } catch (err) {

      console.error(err);

      setError(
        "Failed to load transactions"
      );


    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchTransactions();

  }, []);


  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };


  // ==========================================
  // CREATE TRANSACTION
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      await api.post(
        "/transactions",

        {

          transactionId:
            formData.transactionId,

          customerId:
            formData.customerId,

          amount:
            Number(formData.amount),

          currency:
            formData.currency,

          paymentMethod:
            formData.paymentMethod,

          status:
            formData.status,

        }

      );


      // Reset form

      setFormData({

        transactionId: "",

        customerId: "",

        amount: "",

        currency: "INR",

        paymentMethod: "UPI",

        status: "SUCCESS",

      });


      // Refresh table

      await fetchTransactions();


      alert(
        "Transaction created successfully"
      );


    } catch (err) {

      console.error(err);


      const message =

        err.response?.data?.message ||

        err.response?.data ||

        "Failed to create transaction";


      alert(

        typeof message === "string"

          ? message

          : "Failed to create transaction"

      );

    }

  };


  // ==========================================
  // UPDATE STATUS
  // ==========================================
const updateStatus = async (transactionId, newStatus) => {
  try {

    await api.put(
      `/transactions/${transactionId}/status`,
      null,
      {
        params: {
          status: newStatus,
        },
      }
    );

    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction.transactionId === transactionId
          ? {
              ...transaction,
              status: newStatus,
            }
          : transaction
      )
    );

    await fetchTransactions();

  } catch (err) {

    console.error(err);

    alert(
      err.response?.data?.message ||
      err.response?.data ||
      "Failed to update transaction status"
    );

    await fetchTransactions();
  }
};


  // ==========================================
  // STATUS ICON
  // ==========================================

  const getStatusIcon = (status) => {

    switch (status) {

      case "SUCCESS":

        return (
          <CheckCircle2 size={15} />
        );


      case "FAILED":

        return (
          <XCircle size={15} />
        );


      case "PENDING":

        return (
          <Clock3 size={15} />
        );


      default:

        return null;

    }

  };


  // ==========================================
  // SEARCH FILTER
  // ==========================================

  const filteredTransactions =

    transactions.filter((transaction) =>

      transaction.transactionId

        ?.toLowerCase()

        .includes(
          search.toLowerCase()
        )

    );


  return (

    <div className="page-container">


      {/* ======================================
          PAGE HEADER
      ====================================== */}

      <div className="transactions-page-header">

        <div className="page-header">

          <h1>
            Transactions
          </h1>

          <p>
            Search, create, and manage payment transactions.
          </p>

        </div>


        <button

          className="secondary-btn refresh-top-btn"

          onClick={fetchTransactions}

        >

          <RefreshCw size={17} />

          Refresh

        </button>

      </div>


      {/* ======================================
          CREATE TRANSACTION
      ====================================== */}

      <div className="form-card">

        <div className="section-heading">

          <div className="section-title-icon">

            <Plus size={20} />

          </div>


          <div>

            <h2>
              Create Transaction
            </h2>

            <p>
              Add a payment record to the reconciliation workflow.
            </p>

          </div>

        </div>


        <form onSubmit={handleSubmit}>


          <div className="form-row">


            {/* TRANSACTION ID */}

            <div className="form-group">

              <label>
                Transaction ID
              </label>

              <input

                type="text"

                name="transactionId"

                value={formData.transactionId}

                onChange={handleChange}

                placeholder="Example: TXN005"

                required

              />

            </div>


            {/* CUSTOMER ID */}

            <div className="form-group">

              <label>
                Customer ID
              </label>

              <input

                type="text"

                name="customerId"

                value={formData.customerId}

                onChange={handleChange}

                placeholder="Example: CUST005"

                required

              />

            </div>


            {/* AMOUNT */}

            <div className="form-group">

              <label>
                Amount
              </label>

              <input

                type="number"

                name="amount"

                value={formData.amount}

                onChange={handleChange}

                placeholder="Enter amount"

                min="0.01"

                step="0.01"

                required

              />

            </div>


            {/* CURRENCY */}

            <div className="form-group">

              <label>
                Currency
              </label>

              <select

                name="currency"

                value={formData.currency}

                onChange={handleChange}

              >

                <option value="INR">
                  INR
                </option>

                <option value="USD">
                  USD
                </option>

                <option value="EUR">
                  EUR
                </option>

              </select>

            </div>


            {/* PAYMENT METHOD */}

            <div className="form-group">

              <label>
                Payment Method
              </label>

              <select

                name="paymentMethod"

                value={formData.paymentMethod}

                onChange={handleChange}

              >

                <option value="UPI">
                  UPI
                </option>

                <option value="CARD">
                  CARD
                </option>

                <option value="NET_BANKING">
                  NET BANKING
                </option>

              </select>

            </div>


            {/* STATUS */}

            <div className="form-group">

              <label>
                Status
              </label>

              <select

                name="status"

                value={formData.status}

                onChange={handleChange}

              >

                <option value="SUCCESS">
                  SUCCESS
                </option>

                <option value="PENDING">
                  PENDING
                </option>

                <option value="FAILED">
                  FAILED
                </option>

              </select>

            </div>


            {/* BUTTON */}

            <div className="form-action">

              <button

                type="submit"

                className="primary-btn"

              >

                <Plus size={17} />

                Create Transaction

              </button>

            </div>


          </div>

        </form>

      </div>


      {/* ======================================
          TRANSACTION TABLE
      ====================================== */}

      <div className="table-card">


        <div className="table-header">

          <div>

            <h2>
              All Transactions
            </h2>

            <p>
              View and manage all payment transactions.
            </p>

          </div>


          <div className="table-search">

            <Search size={18} />

            <input

              placeholder="Search transactions..."

              value={search}

              onChange={(e) =>
                setSearch(e.target.value)
              }

            />

          </div>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="loading-state">

            Loading transactions...

          </div>

        )}


        {/* ERROR */}

        {error && (

          <div className="error-message">

            {error}

          </div>

        )}


        {/* TABLE */}

        {!loading && !error && (

          <div className="table-wrapper">

            <table>

              <thead>

                <tr>

                  <th>
                    ID
                    <ArrowUpDown size={14} />
                  </th>

                  <th>
                    Transaction ID
                    <ArrowUpDown size={14} />
                  </th>

                  <th>
                    Customer ID
                  </th>

                  <th>
                    Amount
                    <ArrowUpDown size={14} />
                  </th>

                  <th>
                    Payment Method
                  </th>

                  <th>
                    Status
                    <ArrowUpDown size={14} />
                  </th>

                  <th>
                    Created At
                  </th>

                  <th>
                    Update Status
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredTransactions.length === 0 ? (

                  <tr>

                    <td

                      colSpan="8"

                      className="empty-table"

                    >

                      <div className="empty-table-content">

                        <ArrowUpDown size={28} />

                        <p>
                          No transactions found
                        </p>

                      </div>

                    </td>

                  </tr>

                ) : (

                  filteredTransactions.map(
                    (transaction) => (

                      <tr key={transaction.id}>


                        <td>
                          {transaction.id}
                        </td>


                        <td className="transaction-id">

                          {transaction.transactionId}

                        </td>


                        <td>

                          {transaction.customerId}

                        </td>


                        <td className="amount">

                          ₹{" "}

                          {Number(
                            transaction.amount
                          ).toLocaleString()}

                        </td>


                        <td>

                          {transaction.paymentMethod}

                        </td>


                        <td>

                          <span

                            className={
                              `status-badge ${transaction.status?.toLowerCase()}`
                            }

                          >

                            {getStatusIcon(
                              transaction.status
                            )}

                            {transaction.status}

                          </span>

                        </td>


                        <td>
  {transaction.transactionTime
    ? new Date(transaction.transactionTime).toLocaleString()
    : "-"
  }
</td>


                        <td>

                          <select

                            className="status-select"

                            value={transaction.status}

                            onChange={(e) =>

                              updateStatus(

                                transaction.transactionId,

                                e.target.value

                              )

                            }

                          >

                            <option value="SUCCESS">
                              SUCCESS
                            </option>

                            <option value="PENDING">
                              PENDING
                            </option>

                            <option value="FAILED">
                              FAILED
                            </option>

                          </select>

                        </td>


                      </tr>

                    )

                  )

                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}

export default Transactions;