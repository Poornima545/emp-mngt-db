import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = formData;
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      alert("Signup successful! Please check your email to confirm.");
      navigate("/login");
    }
  };

  return (
    <main className="container mt-5">
      <div
        className="p-5 bg-light shadow rounded"
        style={{ maxWidth: "450px", marginLeft: "50px", minHeight: "500px" }}
      >
        <header className="mb-4 text-center text-uppercase">
          <h1>Register</h1>
        </header>
        <form onSubmit={handleSignup}>
          {error && <p className="text-danger">{error}</p>}

          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 text-uppercase">
            Signup
          </button>
        </form>

        <p className="mt-3 text-end" style={{ textAlign: "left" }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
};

export default SignUp;
