import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav>
            <h3>Employee Dashboard</h3>
            {user && (
                <div>
                    <span>Welcome, {user.email}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            )}
        </nav>
    );
}
