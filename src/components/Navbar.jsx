import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="d-flex justify-content-between align-items-center py-2 mb-4 border-bottom">
            {user && (
                <div>
                    {/* <span className="me-3">Welcome, {user.email}</span> */}
                    <button className="btn btn-outline-danger btn-sm" onClick={logout}>
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}
