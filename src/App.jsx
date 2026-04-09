import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./Login";

function App() {
  const [user, setUser] = useState(null);
  const [portfolio, setPortfolio] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    price: ""
  });

  // ✅ Keep user logged in after refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser)); // parse back into JS
    }
    const savedPortfolio = localStorage.getItem("portfolio");
    if (savedPortfolio) {
      setPortfolio(JSON.parse(savedPortfolio));
    }
  }, []);

  // ✅ Persist portfolio whenever it changes
  useEffect(() => {
    localStorage.setItem("portfolio", JSON.stringify(portfolio));
  }, [portfolio]);

  // ✅ Show login first
  if (!user) {
    return <Login setUser={setUser} />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addInvestment = (e) => {
    e.preventDefault();

    if (!form.name || !form.quantity || !form.price) return;

    const newItem = {
      id: Date.now(),
      name: form.name,
      quantity: parseFloat(form.quantity),
      price: parseFloat(form.price)
    };

    setPortfolio([...portfolio, newItem]);
    setForm({ name: "", quantity: "", price: "" });
  };

  const deleteInvestment = (id) => {
    setPortfolio(portfolio.filter((item) => item.id !== id));
  };

  const totalValue = portfolio.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div className="container">
      <h1>📊 Investment Portfolio Tracker</h1>
      <h2>Welcome, {user} 👋</h2>

      {/* 🔓 Logout */}
      <button
        onClick={() => {
          localStorage.removeItem("user");
          setUser(null);
        }}
        style={{ marginBottom: "10px" }}
      >
        Logout
      </button>

      <form onSubmit={addInvestment} className="form">
        <input
          type="text"
          name="name"
          placeholder="Asset Name (e.g. AAPL)"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price per unit"
          value={form.price}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>

      <h2>Total Value: ₹{totalValue.toFixed(2)}</h2>

      <table>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {portfolio.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price}</td>
              <td>₹{(item.quantity * item.price).toFixed(2)}</td>
              <td>
                <button onClick={() => deleteInvestment(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;