
import './App.css'
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Landing from "./pages/landing.jsx";
import Login from "./pages/Login.jsx";
import SignIn from "./pages/SignIn.jsx";
import Profile from "./pages/Profile.jsx";
import PrevProj from "./pages/prevProj.jsx";
import { Routes, Route } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import {useEffect} from "react";
import ProtectedRoute from "./components/ProtectedRoute";





function DashboardLayout ({children}) {
  const navigate = useNavigate();
  useEffect(()=>{
    const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        let timer;
        try{
          const decoded = jwtDecode(token);
          if ( typeof decoded !== "number"){
            localStorage.removeItem("token");
            navigate("/login", {replace: true});
            return;
          }
          const expiryTime = decoded.exp * 1000;
            const remainingTime = expiryTime - Date.now();

            if (remainingTime <= 0) {
                localStorage.removeItem("token");
                navigate("/login", { replace: true });
                return;
            }

            timer = setTimeout(() => {
                localStorage.removeItem("token");
                navigate("/login", { replace: true });
            }, Math.min(remainingTime, 2147483647));

        } catch (err) {
            localStorage.removeItem("token");
            navigate("/login", { replace: true });
        }

        return () => clearTimeout(timer);

    }, [navigate]);

    
  return (
    <div className= "flex min-h-screen">
      <Navbar />
      <main className="flex-1 px-12 py-8">
        {children}
      </main>
    </div>
  );
}

function App() {

  return (
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<SignIn />} />


          <Route path="/home" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Home />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route path="/profile" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route path="/prevprojs" element={
          <ProtectedRoute>
            <DashboardLayout>
              <PrevProj />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />


      </Routes>
    
  );
}

export default App;
