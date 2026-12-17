
import './App.css'
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Landing from "./pages/landing.jsx";
import Login from "./pages/Login.jsx";
import SignIn from "./pages/SignIn.jsx";
import Profile from "./pages/Profile.jsx";
import PrevProj from "./pages/prevProj.jsx";
import ProjPage from "./pages/ProjPage.jsx";
import NewAnalysis from "./pages/NewAnalysis.jsx";
import { Routes, Route } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import {useEffect} from "react";
import ProtectedRoute from "./components/ProtectedRoute";





function DashboardLayout ({children}) {
  

    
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

      <Route path="/ProjPage/:projectId/rework" element={
          <ProtectedRoute>
            <DashboardLayout>
              <ProjPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route path="/analysis" element={
        <ProtectedRoute>
          <DashboardLayout>
            <NewAnalysis />
          </DashboardLayout>
        </ProtectedRoute>
      }
    />


      </Routes>
    
  );
}

export default App;
