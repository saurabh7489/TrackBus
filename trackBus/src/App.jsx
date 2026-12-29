import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Login from './Pages/Login';
import Register from './Pages/Register';
import ForgetPassword from './Pages/ForgetPassword';

import Home from './Student/Home';
import SearchBus from './Student/SearchBus';

import DriverHome from './Driver/DriverHome';
import DriverRoute from './Driver/DriverRoute';

import AdminHome from './Admin/AdminHome';
import ManageBuses from './Admin/ManageBuses';
import ManageDrivers from './Admin/ManageDrivers';

import Profile from './components/Profile';

function Guard({ roles }) {
    const { user, ready } = useAuth();
    const location = useLocation();

    if (!ready) {
        return (
            <div className="grid min-h-screen place-items-center bg-black text-zinc-300">
                Loading TrackBus…
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to={`/${user.role}`} replace />;
    }

    const isProfile = location.pathname.endsWith('/profile');

    return (
        <>
            {!isProfile && <Navbar />}
            <Sidebar />

            <main className="min-h-screen bg-black pb-24 text-white">
                <Outlet />
            </main>

            {!isProfile && <Footer />}
        </>
    );
}

function HomeRedirect() {
    const { user, ready } = useAuth();

    return !ready
        ? <div className="min-h-screen bg-black" />
        : <Navigate to={user ? `/${user.role}` : '/login'} replace />;
}

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<HomeRedirect />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgetPassword />} />

                    <Route element={<Guard roles={['student']} />}>
                        <Route path="/student" element={<Home />} />
                        <Route path="/student/search-bus" element={<SearchBus />} />
                        <Route path="/student/search-bus/:busId" element={<SearchBus />} />
                        <Route path="/student/profile" element={<Profile />} />
                        <Route
                            path="/student/appearance"
                            element={<Navigate to="/student/profile" replace />}
                        />
                    </Route>

                    <Route element={<Guard roles={['driver']} />}>
                        <Route path="/driver" element={<DriverHome />} />
                        <Route path="/driver/route" element={<DriverRoute />} />
                        <Route path="/driver/profile" element={<Profile />} />
                        <Route
                            path="/driver/appearance"
                            element={<Navigate to="/driver/profile" replace />}
                        />
                    </Route>

                    <Route element={<Guard roles={['admin']} />}>
                        <Route path="/admin" element={<AdminHome />} />
                        <Route path="/admin/buses" element={<ManageBuses />} />
                        <Route path="/admin/drivers" element={<ManageDrivers />} />
                        <Route path="/admin/profile" element={<Profile />} />
                        <Route
                            path="/admin/appearance"
                            element={<Navigate to="/admin/profile" replace />}
                        />
                    </Route>

                    <Route path="*" element={<HomeRedirect />} />
                </Routes>
            </AuthProvider>
        </ThemeProvider>
    );
}