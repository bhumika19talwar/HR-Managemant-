import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { LogIn, LogOut, Clock, CheckCircle2 } from 'lucide-react';
import { Card, Badge, Btn, Select, PageHeader, Table } from '../components/ui';

const statusMeta = {
    PRESENT:  { color:'var(--teal)',  label:'Present' },
    ABSENT:   { color:'var(--red)',   label:'Absent' },
    HALF_DAY: { color:'var(--amber)', label:'Half Day' },
    LEAVE:    { color:'var(--blue)',  label:'On Leave' },
};

export default function Attendance() {
    const [records,   setRecords]   = useState([]);
    const [employees, setEmployees] = useState([]);
    const [selEmp,    setSelEmp]    = useState('');
    const [loading,   setLoading]   = useState(false);

    const load = () => api.get('/attendance').then(r => setRecords(r.data));
    useEffect(() => { load(); api.get('/employees').then(r => setEmployees(r.data)); }, []);

    const checkIn = async () => {
        if (!selEmp) return toast.error('Please select an employee');
        setLoading(true);
        try {
            await api.post('/attendance/checkin', { employeeId: selEmp });
            toast.success('Check-in recorded');
            setSelEmp(''); load();
        } catch { toast.error('Failed to record check-in'); }
        finally { setLoading(false); }
    };

    const checkOut = async id => {
        await api.put(`/attendance/${id}/checkout`);
        toast.success('Check-out recorded');
        load();
    };

    const today   = new Date().toISOString().slice(0,10);
    const todayR  = records.filter(r => r.date === today);
    const present = todayR.filter(r => r.status === 'PRESENT').length;
    const noOut   = todayR.filter(r => !r.checkOut).length;

    return (
        <div>
            <PageHeader title="Attendance" subtitle={`${today} · ${todayR.length} records today · ${present} present`}/>

            {/* Check-in panel */}
            <Card style={{ padding:24, marginBottom:20 }}>
                <div style={{ fontSize:13, fontWeight:700, color:'var(--text2)', letterSpacing:'0.5px', textTransform:'uppercase', marginBottom:16 }}>
                    Mark Attendance
                </div>
                <div style={{ display:'flex', gap:12, alignItems:'flex-end' }}>
                    <div style={{ flex:1 }}>
                        <Select
                            label="Select Employee"
                            value={selEmp}
                            onChange={e => setSelEmp(e.target.value)}
                        >
                            <option value="">Choose employee…</option>
                            {employees.map(e => (
                                <option key={e.id} value={e.id}>{e.firstName} {e.lastName} — {e.department||'N/A'}</option>
                            ))}
                        </Select>
                    </div>
                    <Btn variant="teal" onClick={checkIn} disabled={loading || !selEmp}>
                        <LogIn size={15}/> {loading ? 'Recording…' : 'Check In'}
                    </Btn>
                </div>

                {/* Quick stats row */}
                <div style={{ display:'flex', gap:16, marginTop:18, paddingTop:18, borderTop:'1px solid var(--border)' }}>
                    {[
                        { label:"Today's Check-ins", value:todayR.length, color:'var(--blue)' },
                        { label:'Currently Present',  value:present,        color:'var(--teal)' },
                        { label:'Awaiting Check-out', value:noOut,          color:'var(--amber)' },
                        { label:'Total Records',      value:records.length, color:'var(--text2)' },
                    ].map(s => (
                        <div key={s.label} style={{ flex:1, textAlign:'center' }}>
                            <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.value}</div>
                            <div style={{ fontSize:11.5, color:'var(--text3)', marginTop:3 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <Table
                    columns={[
                        { key:'employee', label:'Employee', render:r => (
                                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                                    <div style={{
                                        width:32, height:32, borderRadius:8,
                                        background:'var(--teal-dim)', border:'1px solid rgba(13,217,180,0.2)',
                                        display:'flex', alignItems:'center', justifyContent:'center',
                                        fontSize:13, fontWeight:700, color:'var(--teal)',
                                    }}>
                                        {(r.employee?.firstName||'?').charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight:600 }}>{r.employee?.firstName} {r.employee?.lastName}</div>
                                        <div style={{ fontSize:12, color:'var(--text3)' }}>{r.employee?.department||'—'}</div>
                                    </div>
                                </div>
                            )},
                        { key:'date',     label:'Date',     nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13 }}>{r.date}</span>
                            )},
                        { key:'checkIn',  label:'Check In',  nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--teal)', fontWeight:600 }}>
                {r.checkIn || '—'}
              </span>
                            )},
                        { key:'checkOut', label:'Check Out', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color: r.checkOut ? 'var(--text2)' : 'var(--amber)', fontWeight: r.checkOut ? 400 : 600 }}>
                {r.checkOut || 'Pending'}
              </span>
                            )},
                        { key:'duration', label:'Duration', render:r => {
                                if (!r.checkIn || !r.checkOut) return <span style={{ color:'var(--text3)' }}>—</span>;
                                const [ih,im] = r.checkIn.split(':').map(Number);
                                const [oh,om] = r.checkOut.split(':').map(Number);
                                const mins = (oh*60+om) - (ih*60+im);
                                if (mins < 0) return '—';
                                return <span style={{ color:'var(--text2)', fontSize:13 }}>{Math.floor(mins/60)}h {mins%60}m</span>;
                            }},
                        { key:'status',   label:'Status',   render:r => {
                                const m = statusMeta[r.status] || statusMeta.PRESENT;
                                return <Badge label={m.label} color={m.color}/>;
                            }},
                    ]}
                    data={records}
                    emptyText="No attendance records yet. Use the check-in panel above."
                    actions={r => !r.checkOut ? [
                        <Btn key="o" variant="danger" size="sm" onClick={() => checkOut(r.id)}>
                            <LogOut size={13}/> Check Out
                        </Btn>
                    ] : [
                        <span key="done" style={{ fontSize:12, color:'var(--teal)', display:'flex', alignItems:'center', gap:4 }}>
              <CheckCircle2 size={14}/> Done
            </span>
                    ]}
                />
            </Card>
        </div>
    );
}