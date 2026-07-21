import { useEffect, useState } from "react";
import api from "../services/api";

export default function Menu() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("General");
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const response = await api.get("/menu");
      setItems(response.data);
    } catch {
      setError("Unable to load menu.");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const createItem = async (event) => {
    event.preventDefault();
    if (!name || !price) return;

    try {
      await api.post("/menu", {
        name,
        description,
        price: Number(price),
        category,
      });
      setName("");
      setDescription("");
      setPrice("");
      setCategory("General");
      fetchItems();
    } catch {
      setError("Unable to save menu item.");
    }
  };

  const deleteItem = async (id) => {
    try {
      await api.delete(`/menu/${id}`);
      fetchItems();
    } catch {
      setError("Unable to delete item.");
    }
  };

  return (
    <div>
      <h1 className="page-title">Menu</h1>
      <div className="panel">
        <form className="form-grid" onSubmit={createItem}>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Name"
          />
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Description"
          />
          <input
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="Price"
            type="number"
            step="0.01"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>General</option>
            <option>Appetizer</option>
            <option>Main</option>
            <option>Dessert</option>
            <option>Beverage</option>
          </select>
          <div className="form-actions">
            <button type="submit">Add item</button>
          </div>
        </form>
        {error && <div className="toast">{error}</div>}
      </div>

      <div className="panel">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => deleteItem(item._id)}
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
