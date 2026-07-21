import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);
  const [menu, setMenu] = useState([]);
  const [tableId, setTableId] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [ordersRes, tablesRes, menuRes] = await Promise.all([
        api.get("/orders"),
        api.get("/tables"),
        api.get("/menu"),
      ]);

      setOrders(ordersRes.data);
      setTables(tablesRes.data);
      setMenu(menuRes.data);
    } catch {
      setError("Unable to load orders.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateItem = (itemId, quantity) => {
    setSelectedItems((current) => {
      const existing = current.find((item) => item.menuItemId === itemId);
      if (!existing) {
        return [...current, { menuItemId: itemId, quantity }];
      }
      return current.map((item) =>
        item.menuItemId === itemId ? { ...item, quantity } : item,
      );
    });
  };

  const createOrder = async (event) => {
    event.preventDefault();
    if (!tableId || selectedItems.length === 0) {
      setError("Please select a table and at least one menu item.");
      return;
    }

    try {
      await api.post("/orders", { tableId, items: selectedItems });
      setTableId("");
      setSelectedItems([]);
      fetchData();
    } catch {
      setError("Unable to create order.");
    }
  };

  const deleteOrder = async (id) => {
    try {
      await api.delete(`/orders/${id}`);
      fetchData();
    } catch {
      setError("Unable to delete order.");
    }
  };

  return (
    <div>
      <h1 className="page-title">Orders</h1>
      <div className="panel">
        <form className="form-grid" onSubmit={createOrder}>
          <select
            value={tableId}
            onChange={(event) => setTableId(event.target.value)}
          >
            <option value="">Select table</option>
            {tables.map((table) => (
              <option key={table._id} value={table._id}>
                Table {table.number}
              </option>
            ))}
          </select>

          {menu.map((item) => (
            <div
              key={item._id}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 100px",
                gap: "12px",
              }}
            >
              <span>
                {item.name} (${item.price.toFixed(2)})
              </span>
              <input
                type="number"
                min="0"
                value={
                  selectedItems.find((entry) => entry.menuItemId === item._id)
                    ?.quantity || 0
                }
                onChange={(event) =>
                  updateItem(item._id, Number(event.target.value))
                }
              />
            </div>
          ))}

          <div className="form-actions">
            <button type="submit">Create order</button>
          </div>
        </form>
        {error && <div className="toast">{error}</div>}
      </div>

      <div className="panel">
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Table</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id.slice(-6)}</td>
                <td>{order.table?.number ?? "—"}</td>
                <td>${order.total.toFixed(2)}</td>
                <td>{order.status}</td>
                <td>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => deleteOrder(order._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
