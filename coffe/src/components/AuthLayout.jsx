import { Outlet, Navigate } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProviders";
import Navbar from "./Navbar";

export default function AuthLayout() {
    const { token } = useStateContext();

    if (token) {
        return <Navigate to="/" replace />;
    }

    return (
        <div>
            <Navbar />
            <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
                <Outlet />
            </div>
        </div>
    );
}