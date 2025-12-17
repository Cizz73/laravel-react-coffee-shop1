import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function MainLayout() {
    return (
        <div>
            <Navbar />
            <main style={{ minHeight: '80vh' }}>
                <Outlet />
            </main>
        </div>
    );
}