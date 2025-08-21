import axios from "axios";

const API_BASE = "http://localhost:8080/PahanaBillingSystem_war_exploded";

// export const login = (email, password) =>
//   axios.post(`${API_BASE}/login`, { params: { email, password } });

export const login = (email, password) =>
  axios.post(
    `${API_BASE}/login`,
    new URLSearchParams({ email, password }),
    {
      headers: { "Content-Type": "application/x-www-form-urlencoded" }
    }
  );

export const registerUser = (user) =>
  axios.post(`${API_BASE}/register`, user);

export const getCustomers = () =>
  axios.get(`${API_BASE}/customer`);

export const getCustomerById = (customerId) =>
  axios.get(`${API_BASE}/customer/byId`, { params: { customerId } });

export const createCustomer = (data) =>
  axios.post(`${API_BASE}/customer`, null, { params: data });

export const updateCustomer = (data) =>
  axios.put(`${API_BASE}/customer`, null, { params: data });

// Item APIs
export const getItems = () => axios.get(`${API_BASE}/item`);

export const getItemById = async (itemId) => {
  const res = await axios.get(`${API_BASE}/item/byId`, { params: { itemId } });
  // normalize response so UI always gets item object
  if (res.data && res.data.unitPrice !== undefined) return res.data;
  if (res.data && res.data.data) return res.data.data;
  throw new Error("Invalid item response");
};

export const createItem = (data) =>
  axios.post(`${API_BASE}/item`, null, { params: data });

export const updateItem = (data) =>
  axios.put(`${API_BASE}/item`, null, { params: data });

export const deleteItem = (itemId) =>
  axios.delete(`${API_BASE}/item`, { params: { itemId } });

export async function createBill(billData) {
  try {
    const response = await fetch(`${API_BASE}/bill`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(billData),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating bill:", error);
    throw error;
  }
}

export const getBills = () => axios.get(`${API_BASE}/bill`);


