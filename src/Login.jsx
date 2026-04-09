import React, { useState } from "react";


function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (name.trim() === "") {
      alert("Please enter your username");
      return;
    }

    localStorage.setItem("user", name.trim());
    setUser(name.trim());
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>📚 Welcome to Smart Library</h1>
        <p>Login to continue</p>

        <input
          type="text"
          placeholder="Enter your username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;