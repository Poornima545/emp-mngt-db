import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate()
    const { setUser } = useAuth()
    const { email, password } = formData

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}))
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setError('')
        console.log("Logging in with:", { email, password });

        if (!email || !password) {
            setError("Please enter email and password.");
            return;
        }

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            })

            if (error) {
                setError(error.message)
            } else {
                setUser(data.user)
                navigate("/dashboard")
            }
        } catch (err) {
            setError("An unexpected error occurred. Please try again.")
            console.error(err);
        }
    }

    return (
        <>
            <main>
                <header>
                    <h1>Login</h1>
                </header>
                <form onSubmit={handleLogin}>
                    {error && <p>{error}</p>}
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={email}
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
                    <button type="submit">Login</button>
                </form>
                <p>
                    Don’t have an account? <Link to="/signup">Sign up</Link>
                </p>
            </main>
        </>
    )
}

export default Login