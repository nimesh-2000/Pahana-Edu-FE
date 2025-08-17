import { useEffect, useState } from "react";
import { getBills } from "../services/api"; // we'll add this API call

export default function TotalSales() {
  const [bills, setBills] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalQty, setTotalQty] = useState(0);

  useEffect(() => {
    async function fetchBills() {
      try {
        const res = await getBills();
        setBills(res.data || []);

        // Calculate totals
        let amountSum = 0;
        let qtySum = 0;
        res.data.forEach(bill => {
          amountSum += Number(bill.totalAmount || 0);
          qtySum += Number(bill.totalQty || 0);
        });
        setTotalAmount(amountSum);
        setTotalQty(qtySum);
      } catch (err) {
        console.error("Error fetching bills", err);
      }
    }
    fetchBills();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Total Sales Overview</h3>

      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Revenue</h5>
              <p className="card-text fs-3">Rs {totalAmount.toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card text-white bg-info mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Items Sold</h5>
              <p className="card-text fs-3">{totalQty}</p>
            </div>
          </div>
        </div>
      </div>

      <h5>All Bills</h5>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Bill ID</th>
            <th>Customer ID</th>
            <th>Total Qty</th>
            <th>Total Amount</th>
            <th>Bill Date</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill.id || bill.Id}>
              <td>{bill.id || bill.Id}</td>
              <td>{bill.customerId}</td>
              <td>{bill.totalQty}</td>
              <td>Rs {bill.totalAmount}</td>
              <td>{new Date(bill.billDate).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
