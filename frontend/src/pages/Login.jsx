import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../api';

import toast from 'react-hot-toast';

import {
    Eye,
    EyeOff,
    ShieldCheck,
} from 'lucide-react';

export default function Login() {

    const navigate = useNavigate();

    const [show, setShow] = useState(false);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        username: '',
        password: '',
    });

    const login = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const res = await api.post('/auth/login', form);

            localStorage.setItem('hrms_token', res.data.token);
            localStorage.setItem('hrms_role', res.data.role);
            localStorage.setItem('hrms_username', res.data.username);
            localStorage.setItem('hrms_employeeId', res.data.employeeId);

            toast.success('Login successful');

            navigate('/');

        } catch {

            toast.error('Invalid username or password');

        }

        setLoading(false);
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'grid',
                gridTemplateColumns: '1fr 480px',
                background: '#071018',
            }}
        >

            {/* LEFT SIDE */}
            <div
                style={{
                    padding: '70px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',

                    background: `
            radial-gradient(circle at top left, rgba(212,175,55,.18), transparent 28%),
            radial-gradient(circle at bottom right, rgba(37,99,235,.18), transparent 28%),
            #071018
          `,
                }}
            >

                <div style={{ maxWidth: 600 }}>

                    <div
                        style={{
                            width: 72,
                            height: 72,
                            borderRadius: 24,
                            background: 'linear-gradient(135deg,#d4af37,#f6d878)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#111',
                            fontWeight: 900,
                            fontSize: 28,
                            marginBottom: 28,
                            boxShadow: '0 20px 50px rgba(212,175,55,.3)',
                        }}
                    >
                        H
                    </div>

                    <div
                        style={{
                            fontSize: 58,
                            fontWeight: 900,
                            lineHeight: 1.1,
                        }}
                    >
                        Enterprise HR & Payroll Platform
                    </div>

                    <div
                        style={{
                            marginTop: 22,
                            fontSize: 18,
                            lineHeight: 1.8,
                            color: 'var(--text2)',
                            maxWidth: 520,
                        }}
                    >
                        Manage payroll, attendance, employees, leaves,
                        analytics and organization workflows from one
                        powerful enterprise dashboard.
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 40,
                }}
            >

                <form
                    onSubmit={login}
                    style={{
                        width: '100%',
                        maxWidth: 420,
                        padding: '42px',
                        borderRadius: 30,
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 25px 60px rgba(0,0,0,.45)',
                    }}
                >

                    <div style={{ textAlign: 'center', marginBottom: 34 }}>

                        <div
                            style={{
                                width: 72,
                                height: 72,
                                borderRadius: 22,
                                background: 'rgba(212,175,55,.12)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px',
                                color: '#d4af37',
                            }}
                        >
                            <ShieldCheck size={34} />
                        </div>

                        <div style={{ fontSize: 32, fontWeight: 800 }}>
                            Sign In
                        </div>

                        <div
                            style={{
                                marginTop: 10,
                                color: 'var(--text3)',
                            }}
                        >
                            Access your organization workspace
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                        <div>
                            <div style={{ marginBottom: 8, fontSize: 13 }}>
                                Username
                            </div>

                            <input
                                value={form.username}
                                onChange={(e) =>
                                    setForm({ ...form, username: e.target.value })
                                }
                                placeholder="Enter username"
                                style={{
                                    width: '100%',
                                    padding: '16px 18px',
                                    borderRadius: 16,
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    background: 'rgba(255,255,255,0.03)',
                                    color: '#fff',
                                    outline: 'none',
                                    fontSize: 15,
                                }}
                            />
                        </div>

                        <div>

                            <div style={{ marginBottom: 8, fontSize: 13 }}>
                                Password
                            </div>

                            <div style={{ position: 'relative' }}>

                                <input
                                    type={show ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={(e) =>
                                        setForm({ ...form, password: e.target.value })
                                    }
                                    placeholder="Enter password"
                                    style={{
                                        width: '100%',
                                        padding: '16px 18px',
                                        borderRadius: 16,
                                        border: '1px solid rgba(255,255,255,0.06)',
                                        background: 'rgba(255,255,255,0.03)',
                                        color: '#fff',
                                        outline: 'none',
                                        fontSize: 15,
                                    }}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShow(!show)}
                                    style={{
                                        position: 'absolute',
                                        right: 14,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        border: 'none',
                                        background: 'transparent',
                                        color: 'var(--text3)',
                                        cursor: 'pointer',
                                    }}
                                >
                                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>

                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                height: 56,
                                border: 'none',
                                borderRadius: 18,
                                background: 'linear-gradient(135deg,#d4af37,#f6d878)',
                                color: '#111',
                                fontWeight: 800,
                                fontSize: 16,
                                cursor: 'pointer',
                                marginTop: 10,
                                boxShadow: '0 15px 35px rgba(212,175,55,.25)',
                            }}
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>

                    </div>
                </form>
            </div>
        </div>
    );
}