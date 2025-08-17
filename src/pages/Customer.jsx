import { useEffect, useState } from "react";
import { getCustomers, createCustomer, updateCustomer } from "../services/api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ accountNumber: "", name: "", address: "", telephone: "" });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const res = await getCustomers();
    setCustomers(res.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    if (editId) {
      await updateCustomer({ customerId: editId, ...form });
    } else {
      await createCustomer(form);
    }
    setForm({ accountNumber: "", name: "", address: "", telephone: "" });
    setEditId(null);
    fetchData();
  };

  const handleEdit = (c) => {
    setForm({ accountNumber: c.accountNumber, name: c.name, address: c.address, telephone: c.telephone });
    setEditId(c.id);
  };

  return (
    <div className="container mt-5">
      <h3>Customer Management</h3>
      <div className="row">
        <div className="col-md-4">
          <input className="form-control mb-2" placeholder="Account Number"
            value={form.accountNumber} onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} />
          <input className="form-control mb-2" placeholder="Name"
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="form-control mb-2" placeholder="Address"
            value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <input className="form-control mb-2" placeholder="Telephone"
            value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
          <button className="btn btn-primary w-100" onClick={handleSubmit}>
            {editId ? "Update Customer" : "Add Customer"}
          </button>
        </div>
        <div className="col-md-8">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th><th>Account</th><th>Name</th><th>Address</th><th>Telephone</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.accountNumber}</td>
                  <td>{c.name}</td>
                  <td>{c.address}</td>
                  <td>{c.telephone}</td>
                  <td>
                    <button className="btn btn-warning btn-sm" onClick={() => handleEdit(c)}>Edit</button>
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
