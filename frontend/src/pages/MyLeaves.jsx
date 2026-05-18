import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, X } from 'lucide-react';
import { Card, Badge, Btn, Modal, Select, Textarea, Input, PageHeader, Table } from '../components/ui';

const statusMeta = {
    PENDING:  { color:'var(--amber)', label:'Pending' },
    APPROVED: { color:'var(--teal)',  label:'Approved' },
    REJECTED: { color:'var(--red)',   label:'Rejected' },
};

export default function MyLeaves() {
    const [leaves,    setLeaves]    = useState([]);
    const [modal,     setModal]     = useState(false);
    const [form,      setForm]      = useState({ fromDate:'', toDate:'', leaveType:'CASUAL', reason:'' });
    const [saving,    setSaving]    = useState(false);
    const empId = localStorage.getItem('hrms_empId');

    const load = () => {
        if (empId) api.get(`/leaves/employee/${empId}`).then(r => setLeaves(r.data));
        else api.get('/leaves').then(r => setLeaves(r.data));
    };

    useEffect(() => { load(); }, []);

    const apply = async () => {
        if (!form.fromDate || !form.toDate) return toast.error('Select dates');
        if (!empId) return toast.error('Employee ID not set. Contact admin.');
        setSaving(true);
        try {
            await api.post('/leaves', { ...form, employeeId: empId });
            toast.success('Leave applied successfully!');
            setModal(false);
            setForm({ fromDate:'', toDate:'', leaveType:'CASUAL', reason:'' });
            load();
        } catch { toast.error('Failed to apply leave'); }
        finally { setSaving(false); }
    };

    const pending  = leaves.filter(l => l.status === 'PENDING').length;
    const approved = leaves.filter(l => l.status === 'APPROVED').length;

    return (
        <div>
            <PageHeader title="My Leaves" subtitle={`${leaves.length} total · ${pending} pending · ${approved} approved`}>
                <Btn variant="primary" onClick={() => setModal(true)}><Plus size={15}/>Apply Leave</Btn>
            </PageHeader>

            {/* Summary */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
                {[
                    { label:'Total Applied',  value:leaves.length,  color:'var(--blue)' },
                    { label:'Pending',        value:pending,         color:'var(--amber)' },
                    { label:'Approved',       value:approved,        color:'var(--teal)' },
                    { label:'Rejected',       value:leaves.filter(l=>l.status==='REJECTED').length, color:'var(--red)' },
                ].map(s => (
                    <div key={s.label} style={{
                        padding:'16px 20px', background:'var(--surface)',
                        border:`1px solid var(--border)`, borderRadius:14,
                        borderLeft:`3px solid ${s.color}`,
                    }}>
                        <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.value}</div>
                        <div style={{ fontSize:12.5, color:'var(--text2)', marginTop:4 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            <Card>
                <Table
                    columns={[
                        { key:'leaveType', label:'Type', render:l => (
                                <span style={{ fontWeight:600, color:'var(--text)' }}>{l.leaveType} Leave</span>
                            )},
                        { key:'fromDate', label:'From', nowrap:true, render:l => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13 }}>{l.fromDate}</span>
                            )},
                        { key:'toDate', label:'To', nowrap:true, render:l => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13 }}>{l.toDate}</span>
                            )},
                        { key:'reason', label:'Reason', render:l => (
                                <span style={{ color:'var(--text2)', fontSize:13 }}>{l.reason||'—'}</span>
                            )},
                        { key:'appliedDate', label:'Applied On', muted:true, nowrap:true },
                        { key:'status', label:'Status', render:l => {
                                const m = statusMeta[l.status]||statusMeta.PENDING;
                                return <Badge label={m.label} color={m.color}/>;
                            }},
                    ]}
                    data={leaves}
                    emptyText="No leave records. Apply for your first leave."
                />
            </Card>

            <Modal open={modal} onClose={() => setModal(false)} title="Apply for Leave" width={460}>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <Select label="Leave Type" value={form.leaveType} onChange={e => setForm({...form,leaveType:e.target.value})}>
                        <option value="CASUAL">Casual Leave</option>
                        <option value="SICK">Sick Leave</option>
                        <option value="ANNUAL">Annual Leave</option>
                        <option value="MATERNITY">Maternity Leave</option>
                        <option value="PATERNITY">Paternity Leave</option>
                        <option value="UNPAID">Unpaid Leave</option>
                    </Select>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                        <Input label="From Date *" type="date" value={form.fromDate} onChange={e => setForm({...form,fromDate:e.target.value})}/>
                        <Input label="To Date *"   type="date" value={form.toDate}   onChange={e => setForm({...form,toDate:e.target.value})}/>
                    </div>
                    <Textarea label="Reason" value={form.reason} onChange={e => setForm({...form,reason:e.target.value})} placeholder="Brief reason for leave..."/>
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={apply} disabled={saving}>{saving?'Submitting…':'Submit Application'}</Btn>
                </div>
            </Modal>
        </div>
    );
}