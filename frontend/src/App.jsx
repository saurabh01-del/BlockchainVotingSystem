import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import "./styles/Navbar.css";
import "./styles/Home.css";
import "./styles/Login.css";
import "./styles/Dashboard.css";
import "./styles/Candidate.css";
import "./styles/Results.css";
import "./styles/Sidebar.css";
import "./styles/AdminDashboard.css";
import "./styles/StudentManagement.css";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import StudentManagement from "./pages/StudentManagement";
import UploadStudents from "./pages/UploadStudents";

import CandidateManagement from "./pages/CandidateManagement";
import ElectionManagement from "./pages/ElectionManagement";

import Results from "./pages/Results";
import NotFound from "./pages/NotFound";

function App() {

  return (

    <>

      <Navbar />

      <Routes>

        {/* Home */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* Student */}

        <Route
          path="/student"
          element={<StudentLogin />}
        />

        <Route
          path="/student/dashboard"
          element={<StudentDashboard />}
        />

        {/* Admin */}

        <Route
          path="/admin"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        {/* Old Student Management */}

        <Route
          path="/admin/upload"
          element={<StudentManagement />}
        />

        {/* New Upload Students Page */}

        <Route
          path="/admin/upload-new"
          element={<UploadStudents />}
        />

        {/* Candidate */}

        <Route
          path="/admin/candidates"
          element={<CandidateManagement />}
        />

        {/* Election */}

        <Route
          path="/admin/election"
          element={<ElectionManagement />}
        />

        {/* Results */}

        <Route
          path="/results"
          element={<Results />}
        />

        {/* About */}

        <Route
          path="/about"
          element={<About />}
        />

        {/* 404 */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </>

  );

}

export default App;