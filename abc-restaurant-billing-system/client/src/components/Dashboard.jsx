import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    tables: 0,
    menu: 0,
    orders: 0,
    bills: 0,
  });
  const [latestOrders, setLatestOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [tablesRes, menuRes, ordersRes, billsRes] = await Promise.all([
          api.get("/tables"),
          api.get("/menu"),
          api.get("/orders"),
          api.get("/bills"),
        ]);

        setStats({
          tables: tablesRes.data.length,
          menu: menuRes.data.length,
          orders: ordersRes.data.length,
          bills: billsRes.data.length,
        });

        setLatestOrders(ordersRes.data.slice(-5).reverse());
      } catch (fetchError) {
        setError("Unable to load dashboard data.");
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <div className="panel panel-grid stats-grid">
        <div className="stat-card">
          <span>Tables</span>
          <strong>{stats.tables}</strong>
        </div>
        <div className="stat-card">
          <span>Menu items</span>
          <strong>{stats.menu}</strong>
        </div>
        <div className="stat-card">
          <span>Orders</span>
          <strong>{stats.orders}</strong>
        </div>
        <div className="stat-card">
          <span>Bills</span>
          <strong>{stats.bills}</strong>
        </div>
      </div>

      <div className="panel">
        <h2>Recent orders</h2>
        {error ? (
          <div className="toast">{error}</div>
        ) : latestOrders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Table</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id.slice(-6)}</td>
                  <td>{order.table?.number ?? "—"}</td>
                  <td>{order.status}</td>
                  <td>${order.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
