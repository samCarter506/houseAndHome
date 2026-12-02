import { Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import MainLayout from "./layouts/MainLayout";
import ClientLayout from "./layouts/ClientLayout";

// Public Pages
import Home from "./pages/Public/Home";
import About from "./pages/Public/About";
import Services from "./pages/Public/Services";
import Gallery from "./pages/Public/Gallery";
import Contact from "./pages/Public/Contact";

// Authentication
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgetPassword";
import ResetPassword from "./pages/ResetPassword";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import Questionnaire from "./pages/admin/Questionnaire";
import Reports from "./pages/admin/Reports";
import Settings from "./pages/admin/Settings";
import Applications from "./pages/admin/Applications";
import HousePlans from "./pages/admin/HousePlans";
import PaymentFees from "./pages/admin/PaymentFees";
import PaymentsManagement from "./pages/admin/PaymentManagement";

// Client Pages
import ClientHousePlan from "./pages/client/HousePlan";
import QuestionnaireLanding from "./pages/client/LandingPage";
import QuestionnairePage from "./pages/client/QuestionnairePage";
import ClientDashboard from "./pages/client/Dashboard";
import Profile from "./pages/client/Profile";

// Payments
import PaymentPage from "./pages/client/PaymentPage";
import PaymentSuccess from "./pages/client/PaymentSuccess";
import PaymentCancelled from "./pages/client/PaymentCancelled";

function App() {
    return (
        <Routes>

            {/* ================= PUBLIC WEBSITE ================= */}

            <Route element={<PublicLayout />}>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/services"
                    element={<Services />}
                />

                <Route
                    path="/gallery"
                    element={<Gallery />}
                />

                <Route
                    path="/contact"
                    element={<Contact />}
                />

            </Route>


            {/* ================= AUTHENTICATION ================= */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />

            <Route
                path="/reset-password/:token"
                element={<ResetPassword />}
            />


            {/* ================= ADMIN ================= */}

            <Route
                path="/admin"
                element={<MainLayout />}
            >

                <Route
                    index
                    element={<Dashboard />}
                />

                <Route
                    path="dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="houseplans"
                    element={<HousePlans />}
                />

                <Route
                    path="users"
                    element={<Users />}
                />

                <Route
                    path="fees"
                    element={<PaymentFees />}
                />
                <Route
                    path="/admin/payments"
                    element={<PaymentsManagement />}
                />

                <Route
                    path="questionnaires"
                    element={<Questionnaire />}
                />

                <Route
                    path="applications"
                    element={<Applications />}
                />

                <Route
                    path="reports"
                    element={<Reports />}
                />

                <Route
                    path="settings"
                    element={<Settings />}
                />

                <Route
                    path="profile"
                    element={<Profile />}
                />

            </Route>


            {/* ================= CLIENT ================= */}

            <Route
                path="/client"
                element={<ClientLayout />}
            >

                {/* /client */}
                <Route
                    index
                    element={<QuestionnaireLanding />}
                />

                {/* /client/dashboard */}
                <Route
                    path="dashboard"
                    element={<ClientDashboard />}
                />

                {/* /client/questionnaire */}
                <Route
                    path="questionnaire"
                    element={<QuestionnairePage />}
                />

                {/* /client/payment/:questionnaireId */}
                <Route
                    path="payment/:questionnaireId"
                    element={<PaymentPage />}
                />

                {/* /client/payment/success */}
                <Route
                    path="payment/success"
                    element={<PaymentSuccess />}
                />

                {/* /client/payment/cancelled */}
                <Route
                    path="payment/cancelled"
                    element={<PaymentCancelled />}
                />

                {/* /client/house-plan */}
                <Route
                    path="house-plan"
                    element={<ClientHousePlan />}
                />

                <Route
                    path="profile"
                    element={<Profile />}
                />

            </Route>

        </Routes>
    );
}

export default App;