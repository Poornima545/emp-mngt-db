import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    password: "",
  });
  const { name, email, department, role, password } = formData;
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    // Creating account with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          department,
          role,
        },
      },
    });

    if (error) {
      setError(error.message);
    } else {
      setUser(data.user);
      navigate("/login");
    }
  };

  return (
    <main>
      <header>
        <h1>Register</h1>
      </header>
      <form onSubmit={handleSignup}>
        {error && <p>{error}</p>}

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={department}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="role"
          placeholder="Enter Role"
          value={role}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={password}
          onChange={handleChange}
          required
        />
        <button type="submit">Signup</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </main>
  );
};

export default Signup;
