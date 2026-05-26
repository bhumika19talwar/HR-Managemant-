import React from 'react';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from 'react-router-dom';

import { Toaster } from 'react-hot-toast';

import Login from './pages/Login';
import Layout from './components/Layout';

import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Leaves from './pages/Leaves';
import Payroll from './pages/Payroll';
import Attendance from './pages/Attendance';
import Holidays from './pages/Holidays';
import Assets from './pages/Assets';
import Regularisation from './pages/Regularisation';
import Medical from './pages/Medical';
import MyAttendance from './pages/MyAttendance';
import MyLeaves from './pages/MyLeaves';
import Performance from './pages/Performance';
import Announcements from './pages/Announcements';
import Profile from './pages/Profile';


// =======================
// AUTH GUARD
// =======================

const Guard = ({ children }) => {

    const token = localStorage.getItem('hrms_token');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};


// =======================
// ROLE GUARD
// =======================

const RoleGuard = ({ children, roles }) => {

    const role = localStorage.getItem('hrms_role');

    if (!roles.includes(role)) {
        return <Navigate to="/" replace />;
    }

    return children;
};


// =======================
// APP
// =======================

export default function App() {

    const token = localStorage.getItem('hrms_token');

    return (

        <BrowserRouter>

            <Toaster
                position="top-right"
                gutter={10}
                toastOptions={{
                    duration: 3500,
                    style: {
                        background: '#1a2236',
                        color: '#eef2ff',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                        padding: '12px 18px',
                    },
                    success: {
                        iconTheme: {
                            primary: '#0dd9b4',
                            secondary: '#111827',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#f4455a',
                            secondary: '#111827',
                        },
                    },
                }}
            />

            <Routes>

                {/* LOGIN ROUTE */}

                <Route
                    path="/login"
                    element={
                        token
                            ? <Navigate to="/" replace />
                            : <Login />
                    }
                />

                {/* PROTECTED ROUTES */}

                <Route
                    path="/"
                    element={
                        <Guard>
                            <Layout />
                        </Guard>
                    }
                >

                    {/* DASHBOARD */}

                    <Route index element={<Dashboard />} />

                    {/* HR / ADMIN ROUTES */}

                    <Route
                        path="employees"
                        element={
                            <RoleGuard roles={['ADMIN', 'HR_MANAGER']}>
                                <Employees />
                            </RoleGuard>
                        }
                    />

                    <Route
                        path="payroll"
                        element={
                            <RoleGuard roles={['ADMIN', 'HR_MANAGER']}>
                                <Payroll />
                            </RoleGuard>
                        }
                    />

                    <Route
                        path="attendance"
                        element={
                            <RoleGuard roles={['ADMIN', 'HR_MANAGER']}>
                                <Attendance />
                            </RoleGuard>
                        }
                    />

                    <Route
                        path="leaves"
                        element={
                            <RoleGuard roles={['ADMIN', 'HR_MANAGER']}>
                                <Leaves />
                            </RoleGuard>
                        }
                    />

                    <Route
                        path="medical"
                        element={
                            <RoleGuard roles={['ADMIN', 'HR_MANAGER']}>
                                <Medical />
                            </RoleGuard>
                        }
                    />

                    <Route
                        path="performance"
                        element={
                            <RoleGuard roles={['ADMIN', 'HR_MANAGER']}>
                                <Performance />
                            </RoleGuard>
                        }
                    />

                    {/* GENERAL ROUTES */}

                    <Route path="holidays" element={<Holidays />} />

                    <Route path="assets" element={<Assets />} />

                    <Route
                        path="regularisation"
                        element={<Regularisation />}
                    />

                    <Route
                        path="my-attendance"
                        element={<MyAttendance />}
                    />

                    <Route
                        path="my-leaves"
                        element={<MyLeaves />}
                    />

                    <Route
                        path="announcements"
                        element={<Announcements />}
                    />

                    <Route
                        path="profile"
                        element={<Profile />}
                    />

                </Route>

                {/* FALLBACK */}

                <Route
                    path="*"
                    element={
                        token
                            ? <Navigate to="/" replace />
                            : <Navigate to="/login" replace />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}