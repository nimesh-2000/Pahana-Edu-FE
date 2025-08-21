// src/pages/Items.jsx
import { useEffect, useState } from "react";
import { getItems, createItem, updateItem, deleteItem } from "../services/api";

export default function Items() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ itemName: "", description: "", unitPrice: "", quantity: "" });
  const [editId, setEditId] = useState(null);

  const fetchItems = async () => {
    const res = await getItems();
    setItems(res.data);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSubmit = async () => {
    if (editId) {
      await updateItem({ itemId: editId, ...form });
    } else {
      await createItem(form);
    }
    setForm({ itemName: "", description: "", unitPrice: "", quantity: "" });
    setEditId(null);
    fetchItems();
  };

  const handleEdit = (item) => {
    setForm({
      itemName: item.itemName,
      description: item.description,
      unitPrice: item.unitPrice,
      quantity: item.quantity
    });
    setEditId(item.Id);
  };

  const handleDelete = async (itemId) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await deleteItem(itemId);
      fetchItems();
    }
  };

  return (
    <div className="container mt-5">
      <h3>Item Management</h3>
      <div className="row">
        <div className="col-md-4">
          <input className="form-control mb-2" placeholder="Item Name"
            value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} />
          <input className="form-control mb-2" placeholder="Description"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="form-control mb-2" type="number" placeholder="Unit Price"
            value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
          <input className="form-control mb-2" type="number" placeholder="Quantity"
            value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          <button className="btn btn-primary w-100" onClick={handleSubmit}>
            {editId ? "Update Item" : "Add Item"}
          </button>
        </div>
        <div className="col-md-8">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Description</th><th>Price</th><th>Qty</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.Id}>
                  <td>{item.Id}</td>
                  <td>{item.itemName}</td>
                  <td>{item.description}</td>
                  <td>{item.unitPrice}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(item)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.Id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
