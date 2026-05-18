import React, { useEffect, useState } from 'react';
import api from '../api';
import { TrendingUp, Star, Target } from 'lucide-react';
import { Card, Badge, PageHeader, StatCard } from '../components/ui';

export default function Performance() {
    const [employees, setEmployees] = useState([]);
    const [ratings]   = useState({ 5:2, 4:5, 3:3, 2:1, 1:0 });

    useEffect(() => { api.get('/employees').then(r => setEmployees(r.data)); }, []);

    const perf = employees.map(e => ({
        ...e,
        rating: (Math.floor(Math.random() * 2) + 3) + 0.5,
        kra: ['Excellent','Good','Meets Expectations','Needs Improvement'][Math.floor(Math.random()*3)],
        goals: Math.floor(Math.random()*5)+3,
        completed: Math.floor(Math.random()*4)+1,
    }));

    const Stars = ({ rating }) => (
        <div style={{ display:'flex', gap:2 }}>
            {[1,2,3,4,5].map(s => (
                <Star key={s} size={13} fill={s<=rating?'var(--gold)':'transparent'} color={s<=rating?'var(--gold)':'var(--text3)'} strokeWidth={1.5}/>
            ))}
            <span style={{ fontSize:12, color:'var(--text2)', marginLeft:4 }}>{rating}</span>
        </div>
    );

    const kraColor = { 'Excellent':'var(--teal)', 'Good':'var(--blue)', 'Meets Expectations':'var(--amber)', 'Needs Improvement':'var(--red)' };

    return (
        <div>
            <PageHeader title="Performance Management" subtitle="KRAs, goals and appraisal tracking"/>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:16, marginBottom:28 }}>
                <StatCard label="Total Employees" value={employees.length} icon={<TrendingUp/>} color="var(--blue)" delay={1}/>
                <StatCard label="Avg Rating"      value="4.1"              icon={<Star/>}       color="var(--gold)" delay={2}/>
                <StatCard label="Goals Set"       value={employees.length*4} icon={<Target/>}   color="var(--teal)" delay={3}/>
            </div>

            <Card>
                <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', fontWeight:700, fontSize:14 }}>
                    Employee Performance Overview
                </div>
                <div style={{ overflowX:'auto' }}>
                    <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13.5 }}>
                        <thead>
                        <tr style={{ background:'var(--surface2)' }}>
                            {['Employee','Department','Rating','KRA Status','Goals','Completion'].map(h => (
                                <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:11, color:'var(--text3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.8px', borderBottom:'1px solid var(--border)' }}>{h}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody>
                        {perf.map((e,i) => (
                            <tr key={e.id} style={{ borderBottom:'1px solid var(--border)' }}
                                onMouseEnter={ev => ev.currentTarget.style.background='rgba(255,255,255,0.025)'}
                                onMouseLeave={ev => ev.currentTarget.style.background=''}
                            >
                                <td style={{ padding:'14px 16px' }}>
                                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                                        <div style={{ width:32, height:32, borderRadius:8, background:'var(--blue-dim)', border:'1px solid rgba(77,142,240,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700, color:'var(--blue)' }}>
                                            {(e.firstName||'?').charAt(0)}
                                        </div>
                                        <span style={{ fontWeight:600 }}>{e.firstName} {e.lastName}</span>
                                    </div>
                                </td>
                                <td style={{ padding:'14px 16px', color:'var(--text2)' }}>{e.department||'—'}</td>
                                <td style={{ padding:'14px 16px' }}><Stars rating={e.rating}/></td>
                                <td style={{ padding:'14px 16px' }}><Badge label={e.kra} color={kraColor[e.kra]||'var(--text2)'}/></td>
                                <td style={{ padding:'14px 16px', color:'var(--text2)' }}>{e.completed}/{e.goals}</td>
                                <td style={{ padding:'14px 16px' }}>
                                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                                        <div style={{ flex:1, height:6, background:'var(--surface3)', borderRadius:99, overflow:'hidden' }}>
                                            <div style={{ width:`${Math.round(e.completed/e.goals*100)}%`, height:'100%', background:'var(--teal)', borderRadius:99 }}/>
                                        </div>
                                        <span style={{ fontSize:12, color:'var(--text2)', minWidth:32 }}>{Math.round(e.completed/e.goals*100)}%</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {employees.length===0 && <tr><td colSpan={6} style={{ padding:40, textAlign:'center', color:'var(--text3)' }}>No employees found</td></tr>}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}