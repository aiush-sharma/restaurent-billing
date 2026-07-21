import { useEffect, useState } from "react";
import api from "../services/api";

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState("");
  const [taxRate, setTaxRate] = useState(0.1);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [billsRes, ordersRes] = await Promise.all([
        api.get("/bills"),
        api.get("/orders"),
      ]);
      setBills(billsRes.data);
      setOrders(ordersRes.data.filter((order) => order.status === "open"));
    } catch {
      setError("Unable to load billing information.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createBill = async (event) => {
    event.preventDefault();
    if (!selectedOrder) {
      setError("Select an order to invoice.");
      return;
    }

    try {
      await api.post("/bills", {
        orderId: selectedOrder,
        taxRate: Number(taxRate),
      });
      setSelectedOrder("");
      loadData();
    } catch {
      setError("Unable to create bill.");
    }
  };

  const markPaid = async (billId) => {
    try {
      await api.patch(`/bills/${billId}/pay`);
      loadData();
    } catch {
      setError("Unable to mark paid.");
    }
  };

  return (
    <div>
      <h1 className="page-title">Bills</h1>

      <div className="panel">
        <form className="form-grid" onSubmit={createBill}>
          <select
            value={selectedOrder}
            onChange={(event) => setSelectedOrder(event.target.value)}
          >
            <option value="">Pick order</option>
            {orders.map((order) => (
              <option key={order._id} value={order._id}>
                Order {order._id.slice(-6)} - Table {order.table?.number ?? "—"}
              </option>
            ))}
          </select>
          <input
            type="number"
            step="0.01"
            min="0"
            value={taxRate}
            onChange={(event) => setTaxRate(event.target.value)}
            placeholder="Tax rate"
          />
          <div className="form-actions">
            <button type="submit">Generate bill</button>
          </div>
        </form>
        {error && <div className="toast">{error}</div>}
      </div>

      <div className="panel">
        <table className="table">
          <thead>
            <tr>
              <th>Bill</th>
              <th>Order</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill) => (
              <tr key={bill._id}>
                <td>{bill._id.slice(-6)}</td>
                <td>{bill.order?._id.slice(-6) ?? "—"}</td>
                <td>${bill.total.toFixed(2)}</td>
                <td>{bill.paid ? "Yes" : "No"}</td>
                <td>
                  {!bill.paid && (
                    <button type="button" onClick={() => markPaid(bill._id)}>
                      Mark paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
