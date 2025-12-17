import { Outlet, Navigate } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProviders";
import Navbar from "./Navbar";

export default function UserLayout() {
    const { token } = useStateContext();

    if (!token) {
      return <Navigate to="/auth/login" replace />;
    }

    return (
        <div>
            <Navbar />
            <main style={{
                maxWidth: '1000px', 
                margin: '40px auto', 
                padding: '0 20px'
            }}>
                <div style={{
                    backgroundColor: '#3b2f2f',
                    borderRadius: '8px',      
                    boxShadow: '0 4px 8px rgba(22, 211, 113, 0.2)', 
                    padding: '30px',           
                    color: '#e0e0e0',       
                    minHeight: '400px',        
                    display: 'flex',          
                    flexDirection: 'column',   
                    alignItems: 'center',      
                    gap: '20px'            
                }}>
                    <h1 style={{
                        fontSize: '2.5em',     
                        fontWeight: 'bold',
                        marginBottom: '10px',  
                        textAlign: 'center',
                        color: '#f5f5f5'      
                    }}>Личный кабинет</h1>

                    {}
                    <div style={{ width: '100%', maxWidth: '700px' }}>
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
}
