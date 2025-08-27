import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { setUser } = useAuth();
    const { email, password } = formData;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please enter email and password.");
            return;
        }

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                setError(error.message);
            } else {
                setUser(data.user);
                navigate("/dashboard");
            }
        } catch (err) {
            setError("An unexpected error occurred. Please try again.");
            console.error(err);
        }
    };

    return (
        <main className="container mt-5">
            <div
                className="p-5 bg-light shadow rounded"
                style={{ maxWidth: "450px", marginLeft: "50px", minHeight: "450px", minHeight: "500px" }}
            >
                <header className="mb-4 text-center text-uppercase">
                    <h1>Login</h1>
                </header>
                <form onSubmit={handleLogin}>
                    {error && <p className="text-danger">{error}</p>}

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
                        Login
                    </button>
                </form>

                <p className="mt-3 text-end" style={{ textAlign: "left" }}>
                    Don’t have an account? <Link to="/signup">Sign up</Link>
                </p>
            </div>
        </main>
    );
};

export default Login;
