import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function MenuLayout() {
    return (
        <div>
            <Navbar />
            <main style={{ maxWidth: 1000, margin: '40px auto', padding: '0 20px' }}>
                <Outlet />
            </main>
        </div>
    );
}
