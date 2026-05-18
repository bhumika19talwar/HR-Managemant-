import React, { useEffect, useState } from 'react';
import api from '../api';
import { Users, CalendarDays, Wallet, Clock4, TrendingUp, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { StatCard, Card } from '../components/ui';

export default function Dashboard() {
    const [data, setData] = useState({ employees:[], leaves:[], payrolls:[], attendance:[] });
    const [loading, setLoading] = useState(true);
    const username = localStorage.getItem('hrms_username');
    const role = localStorage.getItem('hrms_role');

    useEffect(() => {
        Promise.all([
            api.get('/employees'), api.get('/leaves'),
            api.get('/payroll'),   api.get('/attendance'),
        ]).then(([e, l, p, a]) => {
            setData({ employees:e.data, leaves:l.data, payrolls:p.data, attendance:a.data });
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    const active    = data.employees.filter(e => e.status === 'ACTIVE').length;
    const pending   = data.leaves.filter(l => l.status === 'PENDING').length;
    const approved  = data.leaves.filter(l => l.status === 'APPROVED').length;
    const thisMonth = new Date().toISOString().slice(0,7);
    const monthPay  = data.payrolls.filter(p => p.month === thisMonth).length;

    const totalNetPay = data.payrolls
        .filter(p => p.month === thisMonth)
        .reduce((s, p) => s + (p.netSalary || 0), 0);

    const depts = [...new Set(data.employees.map(e => e.department).filter(Boolean))];

    return (
        <div>
            {/* Greeting */}
            <div className="fade-up" style={{ marginBottom:32 }}>
                <div style={{ fontSize:13, color:'var(--text3)', fontWeight:600, letterSpacing:'0.5px', textTransform:'uppercase', marginBottom:4 }}>
                    {role?.replace('_',' ')} Dashboard
                </div>
                <h2 style={{ fontSize:28, fontWeight:800, letterSpacing:'-0.5px' }}>
                    Good {new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening'},{' '}
                    <span style={{ fontFamily:"'Instrument Serif',serif", fontWeight:400, color:'var(--gold)' }}>{username}</span> 👋
                </h2>
                <p style={{ color:'var(--text2)', marginTop:6, fontSize:14 }}>Here's what's happening across your organization today.</p>
            </div>

            {/* Stat cards */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:16, marginBottom:28 }}>
                <StatCard label="Total Employees" value={data.employees.length} icon={<Users/>} color="var(--blue)" trend={`${active} active`} delay={1}/>
                <StatCard label="Pending Leaves"  value={pending}   icon={<CalendarDays/>} color="var(--amber)" trend={`${approved} approved this month`} delay={2}/>
                <StatCard label="Payrolls This Month" value={monthPay} icon={<Wallet/>} color="var(--gold)" trend={`₹${(totalNetPay/100000).toFixed(1)}L total payout`} delay={3}/>
                <StatCard label="Attendance Records" value={data.attendance.length} icon={<Clock4/>} color="var(--teal)" trend="All time" delay={4}/>
            </div>

            {/* Body grid */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>

                {/* Recent employees */}
                <Card className="fade-up fade-up-3">
                    <div style={{ padding:'20px 20px 16px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <div style={{ fontSize:14, fontWeight:700 }}>Recent Employees</div>
                        <a href="/employees" style={{ fontSize:12, color:'var(--gold)', textDecoration:'none', fontWeight:600 }}>View all →</a>
                    </div>
                    <div style={{ padding:'8px 0' }}>
                        {data.employees.slice(0,5).map(e => (
                            <div key={e.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 20px' }}
                                 onMouseEnter={ev => ev.currentTarget.style.background='rgba(255,255,255,0.025)'}
                                 onMouseLeave={ev => ev.currentTarget.style.background=''}
                            >
                                <div style={{
                                    width:36, height:36, borderRadius:10, flexShrink:0,
                                    background:'var(--blue-dim)', border:'1px solid rgba(77,142,240,0.25)',
                                    display:'flex', alignItems:'center', justifyContent:'center',
                                    fontSize:13, fontWeight:700, color:'var(--blue)',
                                }}>
                                    {(e.firstName||'?').charAt(0)}
                                </div>
                                <div style={{ flex:1, overflow:'hidden' }}>
                                    <div style={{ fontSize:13.5, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{e.firstName} {e.lastName}</div>
                                    <div style={{ fontSize:12, color:'var(--text3)' }}>{e.designation || e.department || '—'}</div>
                                </div>
                                <div style={{ fontSize:12, color: e.status==='ACTIVE'?'var(--teal)':'var(--red)', fontWeight:600 }}>{e.status}</div>
                            </div>
                        ))}
                        {data.employees.length === 0 && <div style={{ padding:'32px 20px', textAlign:'center', color:'var(--text3)', fontSize:13 }}>No employees yet</div>}
                    </div>
                </Card>

                {/* Pending leaves */}
                <Card className="fade-up fade-up-4">
                    <div style={{ padding:'20px 20px 16px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <div style={{ fontSize:14, fontWeight:700 }}>Leave Requests</div>
                        <a href="/leaves" style={{ fontSize:12, color:'var(--gold)', textDecoration:'none', fontWeight:600 }}>Manage →</a>
                    </div>
                    <div style={{ padding:'8px 0' }}>
                        {data.leaves.slice(0,5).map(l => {
                            const StatusIcon = l.status==='APPROVED' ? CheckCircle2 : l.status==='REJECTED' ? XCircle : AlertCircle;
                            const sColor = l.status==='APPROVED'?'var(--teal)':l.status==='REJECTED'?'var(--red)':'var(--amber)';
                            return (
                                <div key={l.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 20px' }}
                                     onMouseEnter={ev => ev.currentTarget.style.background='rgba(255,255,255,0.025)'}
                                     onMouseLeave={ev => ev.currentTarget.style.background=''}
                                >
                                    <StatusIcon size={18} color={sColor} strokeWidth={1.8}/>
                                    <div style={{ flex:1 }}>
                                        <div style={{ fontSize:13.5, fontWeight:600 }}>{l.employee?.firstName} {l.employee?.lastName}</div>
                                        <div style={{ fontSize:12, color:'var(--text3)' }}>{l.leaveType} · {l.fromDate} → {l.toDate}</div>
                                    </div>
                                    <span style={{
                                        fontSize:11, fontWeight:700, padding:'3px 9px', borderRadius:99,
                                        background: sColor+'22', color:sColor,
                                    }}>{l.status}</span>
                                </div>
                            );
                        })}
                        {data.leaves.length === 0 && <div style={{ padding:'32px 20px', textAlign:'center', color:'var(--text3)', fontSize:13 }}>No leave requests</div>}
                    </div>
                </Card>

                {/* Department distribution */}
                {depts.length > 0 && (
                    <Card className="fade-up fade-up-5" style={{ gridColumn:'1 / -1' }}>
                        <div style={{ padding:'20px 20px 16px', borderBottom:'1px solid var(--border)' }}>
                            <div style={{ fontSize:14, fontWeight:700 }}>Headcount by Department</div>
                        </div>
                        <div style={{ padding:20, display:'flex', flexWrap:'wrap', gap:12 }}>
                            {depts.map(d => {
                                const count = data.employees.filter(e => e.department === d).length;
                                const pct   = Math.round((count / data.employees.length) * 100);
                                const colors = ['var(--blue)','var(--gold)','var(--teal)','var(--amber)','var(--red)'];
                                const color  = colors[depts.indexOf(d) % colors.length];
                                return (
                                    <div key={d} style={{
                                        flex:'1 1 180px', padding:16, borderRadius:12,
                                        background:'var(--surface2)', border:'1px solid var(--border)',
                                    }}>
                                        <div style={{ fontSize:12, color:'var(--text3)', fontWeight:600, marginBottom:8 }}>{d}</div>
                                        <div style={{ fontSize:22, fontWeight:800, color, marginBottom:8 }}>{count}</div>
                                        <div style={{ height:4, background:'var(--surface3)', borderRadius:99, overflow:'hidden' }}>
                                            <div style={{ width:`${pct}%`, height:'100%', background:color, borderRadius:99, transition:'width .6s' }}/>
                                        </div>
                                        <div style={{ fontSize:11, color:'var(--text3)', marginTop:6 }}>{pct}% of total</div>
                                    </div>
                                );
                            })}
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
}