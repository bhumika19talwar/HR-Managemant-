import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { LogIn, LogOut, Clock } from 'lucide-react';
import { Card, Badge, Btn, PageHeader, Table } from '../components/ui';

export default function MyAttendance() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const empId = localStorage.getItem('hrms_empId');

    const load = () => {
        if (empId) api.get(`/attendance/employee/${empId}`).then(r => setRecords(r.data));
    };

    useEffect(() => { load(); }, []);

    const checkIn = async () => {
        if (!empId) return toast.error('Employee ID not set. Contact admin.');
        setLoading(true);
        try {
            await api.post('/attendance/checkin', { employeeId: empId });
            toast.success('Checked in successfully!');
            load();
        } catch { toast.error('Failed to check in'); }
        finally { setLoading(false); }
    };

    const checkOut = async (id) => {
        await api.put(`/attendance/${id}/checkout`);
        toast.success('Checked out!');
        load();
    };

    const calcHours = (checkIn, checkOut) => {
        if (!checkIn || !checkOut) return '—';
        const [ih, im] = checkIn.split(':').map(Number);
        const [oh, om] = checkOut.split(':').map(Number);
        const mins = (oh * 60 + om) - (ih * 60 + im);
        if (mins < 0) return '—';
        return `${Math.floor(mins/60)}h ${mins%60}m`;
    };

    const today = new Date().toISOString().slice(0,10);
    const todayRecord = records.find(r => r.date === today);
    const totalDays = records.length;
    const presentDays = records.filter(r => r.status === 'PRESENT').length;
    const totalHours = records.reduce((sum, r) => {
        if (!r.checkIn || !r.checkOut) return sum;
        const [ih,im] = r.checkIn.split(':').map(Number);
        const [oh,om] = r.checkOut.split(':').map(Number);
        return sum + ((oh*60+om)-(ih*60+im));
    }, 0);

    const statusMeta = {
        PRESENT:  { color:'var(--teal)',  label:'Present' },
        ABSENT:   { color:'var(--red)',   label:'Absent' },
        HALF_DAY: { color:'var(--amber)', label:'Half Day' },
        LEAVE:    { color:'var(--blue)',  label:'On Leave' },
    };

    return (
        <div>
            <PageHeader title="My Attendance" subtitle="Your personal attendance history"/>

            {/* Today's punch card */}
            <Card style={{ padding:24, marginBottom:22 }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
                    <div>
                        <div style={{ fontSize:13, color:'var(--text2)', marginBottom:4 }}>Today — {today}</div>
                        <div style={{ fontSize:22, fontWeight:800 }}>
                            {todayRecord ? (
                                todayRecord.checkOut ?
                                    <span style={{ color:'var(--teal)' }}>✓ Completed — {calcHours(todayRecord.checkIn, todayRecord.checkOut)}</span> :
                                    <span style={{ color:'var(--amber)' }}>⏳ Checked in at {todayRecord.checkIn}</span>
                            ) : (
                                <span style={{ color:'var(--text3)' }}>Not checked in yet</span>
                            )}
                        </div>
                    </div>
                    <div style={{ display:'flex', gap:12 }}>
                        {!todayRecord && (
                            <Btn variant="teal" onClick={checkIn} disabled={loading}>
                                <LogIn size={15}/>{loading ? 'Recording…' : 'Check In'}
                            </Btn>
                        )}
                        {todayRecord && !todayRecord.checkOut && (
                            <Btn variant="danger" onClick={() => checkOut(todayRecord.id)}>
                                <LogOut size={15}/>Check Out
                            </Btn>
                        )}
                    </div>
                </div>

                {/* Stats row */}
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginTop:20, paddingTop:20, borderTop:'1px solid var(--border)' }}>
                    {[
                        { label:'Total Days',    value:totalDays,                                    color:'var(--blue)' },
                        { label:'Present Days',  value:presentDays,                                  color:'var(--teal)' },
                        { label:'Total Hours',   value:`${Math.floor(totalHours/60)}h`,              color:'var(--gold)' },
                        { label:'Avg Hours/Day', value:presentDays ? `${Math.floor(totalHours/60/presentDays)}h` : '—', color:'var(--amber)' },
                    ].map(s => (
                        <div key={s.label} style={{ textAlign:'center' }}>
                            <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.value}</div>
                            <div style={{ fontSize:11.5, color:'var(--text3)', marginTop:3 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <Table
                    columns={[
                        { key:'date', label:'Date', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13 }}>{r.date}</span>
                            )},
                        { key:'checkIn', label:'Check In', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--teal)', fontWeight:600 }}>{r.checkIn||'—'}</span>
                            )},
                        { key:'checkOut', label:'Check Out', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:r.checkOut?'var(--text2)':'var(--amber)', fontWeight:r.checkOut?400:600 }}>
                {r.checkOut||'Pending'}
              </span>
                            )},
                        { key:'hours', label:'Hours Worked', render:r => (
                                <span style={{ color:'var(--text2)', fontFamily:"'JetBrains Mono',monospace" }}>
                {calcHours(r.checkIn, r.checkOut)}
              </span>
                            )},
                        { key:'status', label:'Status', render:r => {
                                const m = statusMeta[r.status]||statusMeta.PRESENT;
                                return <Badge label={m.label} color={m.color}/>;
                            }},
                    ]}
                    data={records}
                    emptyText="No attendance records found."
                />
            </Card>
        </div>
    );
}