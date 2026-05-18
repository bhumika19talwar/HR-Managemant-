import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Users, CalendarDays, Wallet, Clock4,
    LogOut, Building2, ChevronLeft, ChevronRight, Bell,
    Stethoscope, Package, RefreshCw, CalendarCheck,
    ClipboardList, Megaphone, UserCircle, TrendingUp,
    ChevronDown, ChevronUp,
} from 'lucide-react';

const role = () => localStorage.getItem('hrms_role') || '';
const isAdminOrHR = () => ['ADMIN','HR_MANAGER'].includes(role());

const NAV_GROUPS = [
    {
        group: 'Overview',
        items: [
            { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true, all: true },
            { to: '/announcements', icon: Megaphone, label: 'Announcements', all: true },
            { to: '/profile', icon: UserCircle, label: 'My Profile', all: true },
        ]
    },
    {
        group: 'HR Management',
        adminOnly: true,
        items: [
            { to: '/employees',   icon: Users,        label: 'Employees' },
            { to: '/leaves',      icon: CalendarDays, label: 'Leave Requests' },
            { to: '/attendance',  icon: Clock4,        label: 'Attendance' },
            { to: '/payroll',     icon: Wallet,        label: 'Payroll' },
            { to: '/performance', icon: TrendingUp,    label: 'Performance' },
            { to: '/medical',     icon: Stethoscope,   label: 'Medical Records' },
        ]
    },
    {
        group: 'Self Service',
        items: [
            { to: '/my-leaves',      icon: ClipboardList, label: 'My Leaves',     all: true },
            { to: '/my-attendance',  icon: Clock4,         label: 'My Attendance', all: true },
            { to: '/regularisation', icon: RefreshCw,      label: 'Regularisation',all: true },
        ]
    },
    {
        group: 'Company',
        items: [
            { to: '/holidays', icon: CalendarCheck, label: 'Holidays', all: true },
            { to: '/assets',   icon: Package,       label: 'Assets',   all: true },
        ]
    },
];

const roleColors = {
    ADMIN:      { bg: 'rgba(201,168,76,0.15)',  color: '#c9a84c' },
    HR_MANAGER: { bg: 'rgba(77,142,240,0.15)',  color: '#4d8ef0' },
    EMPLOYEE:   { bg: 'rgba(13,217,180,0.12)',  color: '#0dd9b4' },
};

export default function Layout() {
    const [collapsed, setCollapsed] = useState(false);
    const [closedGroups, setClosedGroups] = useState({});
    const navigate = useNavigate();
    const location = useLocation();
    const userRole = localStorage.getItem('hrms_role') || 'EMPLOYEE';
    const username = localStorage.getItem('hrms_username') || 'User';
    const rc = roleColors[userRole] || roleColors.EMPLOYEE;
    const W = collapsed ? 72 : 260;

    const logout = () => { localStorage.clear(); navigate('/login'); };

    const toggleGroup = (group) => {
        setClosedGroups(prev => ({ ...prev, [group]: !prev[group] }));
    };

    const pageTitle = NAV_GROUPS
        .flatMap(g => g.items)
        .find(n => n.end ? location.pathname === n.to : location.pathname.startsWith(n.to))?.label || 'HRMS';

    const filteredGroups = NAV_GROUPS.map(g => ({
        ...g,
        items: g.items.filter(item => item.all || isAdminOrHR())
    })).filter(g => !g.adminOnly || isAdminOrHR());

    return (
        <div style={{ display:'flex', minHeight:'100vh', background:'var(--bg)' }}>

            {/* Sidebar */}
            <aside style={{
                width: W, flexShrink:0, background:'var(--surface)',
                borderRight:'1px solid var(--border)',
                display:'flex', flexDirection:'column',
                position:'fixed', top:0, left:0, height:'100vh',
                transition:'width .28s cubic-bezier(.4,0,.2,1)',
                zIndex:200, overflow:'hidden',
            }}>

                {/* Logo */}
                <div style={{
                    height:64, display:'flex', alignItems:'center',
                    padding:'0 16px', borderBottom:'1px solid var(--border)',
                    gap:10, flexShrink:0,
                }}>
                    <div style={{
                        width:36, height:36, borderRadius:10, flexShrink:0,
                        background:'linear-gradient(135deg,#c9a84c,#f0c96e)',
                        display:'flex', alignItems:'center', justifyContent:'center',
                        boxShadow:'0 4px 16px rgba(201,168,76,0.35)',
                    }}>
                        <Building2 size={18} color="#0d1220" strokeWidth={2.5}/>
                    </div>
                    {!collapsed && (
                        <div style={{ overflow:'hidden', whiteSpace:'nowrap' }}>
                            <div style={{ fontWeight:800, fontSize:14, color:'var(--text)' }}>HRMS Pro</div>
                            <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.8px', textTransform:'uppercase' }}>Enterprise Suite</div>
                        </div>
                    )}
                    <button onClick={() => setCollapsed(!collapsed)} style={{
                        marginLeft:'auto', background:'none', border:'none',
                        color:'var(--text2)', cursor:'pointer', flexShrink:0, padding:4,
                    }}>
                        {collapsed ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}
                    </button>
                </div>

                {/* Nav Groups */}
                <nav style={{ flex:1, padding:'8px 8px', overflowY:'auto', overflowX:'hidden' }}>
                    {filteredGroups.map(({ group, items }) => (
                        <div key={group} style={{ marginBottom:4 }}>
                            {/* Group header */}
                            {!collapsed && (
                                <div
                                    onClick={() => toggleGroup(group)}
                                    style={{
                                        display:'flex', alignItems:'center', justifyContent:'space-between',
                                        padding:'8px 10px 4px', cursor:'pointer',
                                    }}
                                >
                  <span style={{ fontSize:10, fontWeight:700, color:'var(--text3)', letterSpacing:'1px', textTransform:'uppercase' }}>
                    {group}
                  </span>
                                    {closedGroups[group] ? <ChevronDown size={12} color="var(--text3)"/> : <ChevronUp size={12} color="var(--text3)"/>}
                                </div>
                            )}

                            {/* Nav items */}
                            {!closedGroups[group] && items.map(({ to, icon:Icon, label, end }) => (
                                <NavLink key={to} to={to} end={end} style={({ isActive }) => ({
                                    display:'flex', alignItems:'center',
                                    gap:10, padding: collapsed ? '11px 18px' : '10px 12px',
                                    borderRadius:10, marginBottom:2, textDecoration:'none',
                                    transition:'all .15s', position:'relative',
                                    background: isActive ? 'var(--gold-glow)' : 'transparent',
                                    color: isActive ? 'var(--gold)' : 'var(--text2)',
                                    justifyContent: collapsed ? 'center' : 'flex-start',
                                })}>
                                    {({ isActive }) => (
                                        <>
                                            {isActive && !collapsed && (
                                                <span style={{
                                                    position:'absolute', left:0, top:'15%', height:'70%',
                                                    width:3, borderRadius:'0 3px 3px 0',
                                                    background:'var(--gold)', boxShadow:'0 0 8px var(--gold)',
                                                }}/>
                                            )}
                                            <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} style={{ flexShrink:0 }}/>
                                            {!collapsed && (
                                                <span style={{ fontSize:13, fontWeight: isActive ? 600 : 400, whiteSpace:'nowrap' }}>
                          {label}
                        </span>
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>

                {/* User + Logout */}
                <div style={{ padding:'10px 10px 14px', borderTop:'1px solid var(--border)', flexShrink:0 }}>
                    {!collapsed && (
                        <div style={{
                            display:'flex', alignItems:'center', gap:10,
                            padding:'10px 12px', borderRadius:10,
                            background:'var(--surface2)', marginBottom:8,
                        }}>
                            <div style={{
                                width:34, height:34, borderRadius:9, flexShrink:0,
                                background:`linear-gradient(135deg,${rc.color}33,${rc.color}55)`,
                                border:`1px solid ${rc.color}44`,
                                display:'flex', alignItems:'center', justifyContent:'center',
                                fontSize:13, fontWeight:700, color:rc.color,
                            }}>
                                {username.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ overflow:'hidden', flex:1 }}>
                                <div style={{ fontSize:13, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{username}</div>
                                <span style={{
                                    fontSize:10, fontWeight:600, padding:'2px 7px', borderRadius:20,
                                    background:rc.bg, color:rc.color, letterSpacing:'0.5px',
                                }}>
                  {userRole.replace('_',' ')}
                </span>
                            </div>
                        </div>
                    )}
                    <button onClick={logout} title="Logout" style={{
                        display:'flex', alignItems:'center',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        gap:10, width:'100%', padding:'10px 14px',
                        background:'var(--red-dim)', border:'1px solid rgba(244,69,90,0.2)',
                        borderRadius:10, color:'var(--red)', cursor:'pointer',
                        fontSize:13, fontWeight:500, transition:'all .18s',
                    }}
                            onMouseEnter={e => e.currentTarget.style.background='rgba(244,69,90,0.2)'}
                            onMouseLeave={e => e.currentTarget.style.background='var(--red-dim)'}
                    >
                        <LogOut size={15}/>
                        {!collapsed && 'Sign Out'}
                    </button>
                </div>
            </aside>

            {/* Main */}
            <div style={{
                marginLeft:W, flex:1, display:'flex', flexDirection:'column',
                transition:'margin-left .28s cubic-bezier(.4,0,.2,1)', minHeight:'100vh',
            }}>
                {/* Topbar */}
                <header style={{
                    height:64, background:'rgba(8,12,20,0.85)',
                    backdropFilter:'blur(20px)', borderBottom:'1px solid var(--border)',
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    padding:'0 32px', position:'sticky', top:0, zIndex:100, flexShrink:0,
                }}>
                    <div>
                        <h1 style={{ fontSize:17, fontWeight:700, letterSpacing:'-0.3px' }}>{pageTitle}</h1>
                        <div style={{ fontSize:11, color:'var(--text3)', marginTop:1 }}>
                            {new Date().toLocaleDateString('en-IN',{ weekday:'long', year:'numeric', month:'long', day:'numeric' })}
                        </div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <button style={{
                            width:38, height:38, borderRadius:10, background:'var(--surface2)',
                            border:'1px solid var(--border)', display:'flex', alignItems:'center',
                            justifyContent:'center', color:'var(--text2)', cursor:'pointer', position:'relative',
                        }}>
                            <Bell size={16}/>
                            <span style={{
                                position:'absolute', top:8, right:8, width:7, height:7,
                                borderRadius:'50%', background:'var(--gold)', boxShadow:'0 0 6px var(--gold)',
                            }}/>
                        </button>
                        <NavLink to="/profile" style={{ textDecoration:'none' }}>
                            <div style={{
                                width:38, height:38, borderRadius:10,
                                background:`linear-gradient(135deg,${rc.color}33,${rc.color}55)`,
                                border:`1px solid ${rc.color}44`,
                                display:'flex', alignItems:'center', justifyContent:'center',
                                fontSize:14, fontWeight:700, color:rc.color, cursor:'pointer',
                            }}>
                                {username.charAt(0).toUpperCase()}
                            </div>
                        </NavLink>
                    </div>
                </header>

                <main style={{ flex:1, padding:'32px', overflowY:'auto' }}>
                    <Outlet/>
                </main>
            </div>
        </div>
    );
}