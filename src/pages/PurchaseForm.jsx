import { useState, useEffect } from "react";
import { createBill, getCustomers, getItems, getItemById } from "../services/api";

export default function PurchaseForm() {
  const [customerId, setCustomerId] = useState("");
  const [customers, setCustomers] = useState([]);
  const [items, setItems] = useState([{ id: "", quantity: 1, unitPrice: 0 }]);
  const [availableItems, setAvailableItems] = useState([]);
  const [totalQty, setTotalQty] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [billDate, setBillDate] = useState(new Date().toISOString().slice(0, 16));

  // Load customers & items
  useEffect(() => {
    async function fetchData() {
      try {
        const customersRes = await getCustomers();
        const itemsRes = await getItems();
        setCustomers(customersRes.data);
        setAvailableItems(itemsRes.data);
      } catch (err) {
        console.error("Error loading customers/items", err);
      }
    }
    fetchData();
  }, []);

  // Calculate totals
  useEffect(() => {
    const qtySum = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const amountSum = items.reduce(
      (sum, item) => sum + Number(item.quantity || 0) * Number(item.unitPrice || 0),
      0
    );
    setTotalQty(qtySum);
    setTotalAmount(amountSum);
  }, [items]);

  // Handle item selection / quantity change
  const handleItemChange = async (index, field, value) => {
    const updatedItems = [...items];

    if (field === "quantity") {
      updatedItems[index][field] = Number(value);
      setItems(updatedItems);
      return;
    }

    if (field === "id") {
      updatedItems[index][field] = value;

      if (!value) {
        updatedItems[index].unitPrice = 0;
        setItems(updatedItems);
        return;
      }

      try {
        const itemRes = await getItemById(Number(value));
        updatedItems[index].unitPrice = Number(itemRes.unitPrice || itemRes.UnitPrice || 0);
        updatedItems[index].itemName = itemRes.itemName || itemRes.ItemName || "";
        setItems(updatedItems);
      } catch (err) {
        console.error("Error fetching item details", err);
      }
    }
  };

  const addItemRow = () => {
    setItems([...items, { id: "", quantity: 1, unitPrice: 0 }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerId) return alert("Select a customer first!");

    const billData = {
      customerId: Number(customerId),
      items: items.map(({ id, quantity }) => ({ id: Number(id), quantity: Number(quantity) })),
      totalQty,
      totalAmount,
      billDate,
    };

    try {
      await createBill(billData);
      alert("✅ Bill successfully created!");

      // Reset form
      setCustomerId("");
      setItems([{ id: "", quantity: 1, unitPrice: 0 }]);
      setTotalQty(0);
      setTotalAmount(0);
      setBillDate(new Date().toISOString().slice(0, 16));
    } catch (err) {
      console.error("Error creating bill", err);
      alert("❌ Error creating bill. Check console.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="container mt-4">
      <h3>Create Bill</h3>

      <div className="mb-3">
        <label>Customer</label>
        <select
          className="form-control"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
        >
          <option value="">-- Select Customer --</option>
          {customers.map((cust) => (
            <option key={cust.id} value={cust.id}>
              {cust.name} ({cust.id})
            </option>
          ))}
        </select>
      </div>

      <h5>Items</h5>
      {items.map((item, index) => (
        <div key={index} className="row mb-2">
          <div className="col">
            <select
              className="form-control"
              value={item.id}
              onChange={(e) => handleItemChange(index, "id", e.target.value)}
              required
            >
              <option value="">-- Select Item --</option>
              {availableItems.map((it) => (
                <option key={it.Id || it.id} value={it.Id || it.id}>
                  {it.itemName} ({it.Id || it.id})
                </option>
              ))}
            </select>
          </div>
          <div className="col">
            <input
              type="number"
              min="1"
              placeholder="Quantity"
              className="form-control"
              value={item.quantity}
              onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
              required
            />
          </div>
          <div className="col">
            <input
              type="number"
              placeholder="Unit Price"
              className="form-control"
              value={item.unitPrice}
              readOnly
            />
          </div>
        </div>
      ))}

      <button type="button" className="btn btn-secondary mb-3" onClick={addItemRow}>
        ➕ Add Another Item
      </button>

      <div className="mb-3">
        <label>Total Quantity:</label>
        <input type="number" className="form-control" value={totalQty} readOnly />
      </div>

      <div className="mb-3">
        <label>Total Amount:</label>
        <input type="number" className="form-control" value={totalAmount} readOnly />
      </div>

      <div className="mb-3">
        <label>Bill Date</label>
        <input
          type="datetime-local"
          className="form-control"
          value={billDate}
          onChange={(e) => setBillDate(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary">💾 Create Bill</button>
    </form>
  );
}
