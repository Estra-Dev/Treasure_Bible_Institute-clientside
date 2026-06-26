import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignInPage from "./pages/auth/SignInPage";
import SignUpPage from "./pages/auth/SignUpPage";
import Dashboard from "./pages/student/Dashboard";
import RegisterStudents from "./pages/student/RegisterStudents";
import Navbar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import Students from "./pages/admin/Students";
import AdminRoute from "./components/AdminRoute";
import Profile from "./pages/student/Profile";
import StudentDetails from "./pages/admin/StudentDetails";
import AdminDashboard from "./pages/admin/adminDashboard";
import EditProfile from "./pages/student/EditProfile";
import Footer from "./components/Footer";
import AdmissionLetter from "./pages/student/AdmissionLetter";
import StudentLayout from "./layout/StudentLayout";
import AdminLayout from "./layout/AdminLayout";
import RedirectUser from "./pages/RedirectUser";

const App = () => {
  return (
    <div className="">
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Auth Routes */}
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />

          {/* Students */}
          <Route
            element={
              <ProtectedRoute>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/student-registration"
              element={<RegisterStudents />}
            />
            <Route path="/redirect" element={<RedirectUser />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/edit" element={<EditProfile />} />
            <Route path="/admission-letter" element={<AdmissionLetter />} />
          </Route>

          {/* Admin Route */}
          <Route
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route path="/admin" element={<AdminDashboard />} />

            <Route path="/admin/students" element={<Students />} />
            <Route path="/admin/students/:id" element={<StudentDetails />} />
          </Route>
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
