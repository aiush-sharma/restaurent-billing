import { useEffect, useState } from "react";
import api from "../services/api";

export default function Tables() {
  const [tables, setTables] = useState([]);
  const [number, setNumber] = useState("");
  const [status, setStatus] = useState("available");
  const [error, setError] = useState("");

  const fetchTables = async () => {
    try {
      const response = await api.get("/tables");
      setTables(response.data);
    } catch (err) {
      setError("Unable to load tables.");
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const addTable = async (event) => {
    event.preventDefault();
    if (!number) return;

    try {
      await api.post("/tables", { number: Number(number), status });
      setNumber("");
      setStatus("available");
      fetchTables();
    } catch {
      setError("Unable to create table.");
    }
  };

  const updateTable = async (id, newStatus) => {
    try {
      await api.patch(`/tables/${id}`, { status: newStatus });
      fetchTables();
    } catch {
      setError("Unable to update table.");
    }
  };

  const removeTable = async (id) => {
    try {
      await api.delete(`/tables/${id}`);
      fetchTables();
    } catch {
      setError("Unable to delete table.");
    }
  };

  return (
    <div>
      <h1 className="page-title">Tables</h1>
      <div className="panel">
        <form className="form-grid" onSubmit={addTable}>
          <div>
            <label>Table number</label>
            <input
              value={number}
              onChange={(event) => setNumber(event.target.value)}
              placeholder="e.g. 1"
              type="number"
              min="1"
            />
          </div>
          <div>
            <label>Status</label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="reserved">Reserved</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit">Add table</button>
          </div>
        </form>
        {error && <div className="toast">{error}</div>}
      </div>

      <div className="panel">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tables.map((table) => (
              <tr key={table._id}>
                <td>{table.number}</td>
                <td>{table.status}</td>
                <td>
                  <button
                    type="button"
                    onClick={() =>
                      updateTable(
                        table._id,
                        table.status === "available" ? "occupied" : "available",
                      )
                    }
                  >
                    Toggle
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => removeTable(table._id)}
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
