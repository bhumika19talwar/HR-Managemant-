import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, CheckCircle2, XCircle, Clock, Filter } from 'lucide-react';
import { Card, Badge, Btn, Modal, Select, Textarea, PageHeader, Table } from '../components/ui';
import { Input } from '../components/ui';

const statusMeta = {
    PENDING:  { color:'var(--amber)', label:'Pending' },
    APPROVED: { color:'var(--teal)',  label:'Approved' },
    REJECTED: { color:'var(--red)',   label:'Rejected' },
};

export default function Leaves() {
    const [leaves,    setLeaves]    = useState([]);
    const [employees, setEmployees] = useState([]);
    const [modal,     setModal]     = useState(false);
    const [filter,    setFilter]    = useState('ALL');
    const [form,      setForm]      = useState({ employeeId:'', fromDate:'', toDate:'', leaveType:'CASUAL', reason:'' });
    const [saving,    setSaving]    = useState(false);
    const role = localStorage.getItem('hrms_role');

    const load = () => api.get('/leaves').then(r => setLeaves(r.data));
    useEffect(() => { load(); api.get('/employees').then(r => setEmployees(r.data)); }, []);

    const apply = async () => {
        if (!form.employeeId || !form.fromDate || !form.toDate) return toast.error('Fill all required fields');
        setSaving(true);
        try {
            await api.post('/leaves', form);
            toast.success('Leave application submitted');
            setModal(false);
            setForm({ employeeId:'', fromDate:'', toDate:'', leaveType:'CASUAL', reason:'' });
            load();
        } catch { toast.error('Failed to submit leave'); }
        finally { setSaving(false); }
    };

    const approve = async id => { await api.put(`/leaves/${id}/approve`); toast.success('Leave approved'); load(); };
    const reject  = async id => { await api.put(`/leaves/${id}/reject`);  toast.success('Leave rejected');  load(); };

    const canApprove = role === 'ADMIN' || role === 'HR_MANAGER';
    const displayed  = filter === 'ALL' ? leaves : leaves.filter(l => l.status === filter);

    const pending  = leaves.filter(l=>l.status==='PENDING').length;
    const approved = leaves.filter(l=>l.status==='APPROVED').length;
    const rejected = leaves.filter(l=>l.status==='REJECTED').length;

    return (
        <div>
            <PageHeader title="Leave Management" subtitle={`${pending} pending · ${approved} approved · ${rejected} rejected`}>
                <Btn variant="primary" onClick={() => setModal(true)}><Plus size={15}/>Apply Leave</Btn>
            </PageHeader>

            {/* Status filter tabs */}
            <div style={{ display:'flex', gap:8, marginBottom:20 }}>
                {['ALL','PENDING','APPROVED','REJECTED'].map(s => {
                    const count = s==='ALL' ? leaves.length : leaves.filter(l=>l.status===s).length;
                    const color = s==='PENDING'?'var(--amber)':s==='APPROVED'?'var(--teal)':s==='REJECTED'?'var(--red)':'var(--text2)';
                    return (
                        <button key={s} onClick={() => setFilter(s)} style={{
                            padding:'8px 18px', borderRadius:10, cursor:'pointer', fontSize:13, fontWeight:600,
                            background: filter===s ? (s==='ALL'?'var(--surface3)':color+'22') : 'var(--surface)',
                            border: `1px solid ${filter===s ? (s==='ALL'?'var(--border2)':color+'55') : 'var(--border)'}`,
                            color: filter===s ? (s==='ALL'?'var(--text)':color) : 'var(--text2)',
                            transition:'all .18s',
                        }}>
                            {s.charAt(0) + s.slice(1).toLowerCase()} ({count})
                        </button>
                    );
                })}
            </div>

            <Card>
                <Table
                    columns={[
                        { key:'employee', label:'Employee', render:l => (
                                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                                    <div style={{
                                        width:32, height:32, borderRadius:8,
                                        background:'var(--amber-dim)', border:'1px solid rgba(245,158,11,0.25)',
                                        display:'flex', alignItems:'center', justifyContent:'center',
                                        fontSize:13, fontWeight:700, color:'var(--amber)',
                                    }}>
                                        {(l.employee?.firstName||'?').charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight:600, fontSize:13.5 }}>{l.employee?.firstName} {l.employee?.lastName}</div>
                                        <div style={{ fontSize:12, color:'var(--text3)' }}>{l.leaveType} Leave</div>
                                    </div>
                                </div>
                            )},
                        { key:'dates', label:'Duration', nowrap:true, render:l => (
                                <div>
                                    <div style={{ fontSize:13, fontFamily:"'JetBrains Mono',monospace" }}>{l.fromDate} → {l.toDate}</div>
                                    <div style={{ fontSize:11.5, color:'var(--text3)', marginTop:2 }}>Applied: {l.appliedDate||'—'}</div>
                                </div>
                            )},
                        { key:'reason', label:'Reason', render:l => (
                                <span style={{ color:'var(--text2)', fontSize:13 }}>{l.reason || '—'}</span>
                            )},
                        { key:'status', label:'Status', render:l => {
                                const m = statusMeta[l.status] || statusMeta.PENDING;
                                return <Badge label={m.label} color={m.color}/>;
                            }},
                    ]}
                    data={displayed}
                    emptyText="No leave records match the current filter."
                    actions={l => l.status === 'PENDING' && canApprove ? [
                        <Btn key="a" variant="teal" size="sm" onClick={() => approve(l.id)}><CheckCircle2 size={13}/> Approve</Btn>,
                        <Btn key="r" variant="danger" size="sm" onClick={() => reject(l.id)}><XCircle size={13}/> Reject</Btn>,
                    ] : []}
                />
            </Card>

            <Modal open={modal} onClose={() => setModal(false)} title="Apply for Leave">
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <Select label="Employee *" value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}>
                        <option value="">Select employee…</option>
                        {employees.map(e => <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>)}
                    </Select>
                    <Select label="Leave Type" value={form.leaveType} onChange={e=>setForm({...form,leaveType:e.target.value})}>
                        <option value="CASUAL">Casual Leave</option>
                        <option value="SICK">Sick Leave</option>
                        <option value="ANNUAL">Annual Leave</option>
                    </Select>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                        <Input label="From Date *" type="date" value={form.fromDate} onChange={e=>setForm({...form,fromDate:e.target.value})}/>
                        <Input label="To Date *"   type="date" value={form.toDate}   onChange={e=>setForm({...form,toDate:e.target.value})}/>
                    </div>
                    <Textarea label="Reason" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} placeholder="Brief reason for leave…"/>
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={apply} disabled={saving}>{saving?'Submitting…':'Submit Application'}</Btn>
                </div>
            </Modal>
        </div>
    );
}