import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, CheckCircle2, XCircle } from 'lucide-react';
import { Card, Badge, Btn, Modal, Input, Textarea, PageHeader, Table } from '../components/ui';

const statusMeta = {
    PENDING:  { color:'var(--amber)', label:'Pending' },
    APPROVED: { color:'var(--teal)',  label:'Approved' },
    REJECTED: { color:'var(--red)',   label:'Rejected' },
};

export default function Regularisation() {
    const [records, setRecords] = useState([]);
    const [modal,   setModal]   = useState(false);
    const [form,    setForm]    = useState({ date:'', requestedCheckIn:'', requestedCheckOut:'', reason:'' });
    const [saving,  setSaving]  = useState(false);
    const role  = localStorage.getItem('hrms_role');
    const empId = localStorage.getItem('hrms_empId');
    const canApprove = ['ADMIN','HR_MANAGER'].includes(role);

    const load = () => {
        if (canApprove) api.get('/regularisation').then(r => setRecords(r.data));
        else if (empId) api.get(`/regularisation/employee/${empId}`).then(r => setRecords(r.data));
    };
    useEffect(() => { load(); }, []);

    const apply = async () => {
        if (!form.date || !form.requestedCheckIn || !form.requestedCheckOut)
            return toast.error('Fill all required fields');
        if (!empId) return toast.error('Employee ID not found. Contact admin.');
        setSaving(true);
        try {
            await api.post('/regularisation', { ...form, employeeId: empId });
            toast.success('Regularisation request submitted');
            setModal(false); setForm({ date:'', requestedCheckIn:'', requestedCheckOut:'', reason:'' }); load();
        } catch { toast.error('Failed to submit request'); }
        finally { setSaving(false); }
    };

    const approve = async id => { await api.put(`/regularisation/${id}/approve`); toast.success('Approved'); load(); };
    const reject  = async id => { await api.put(`/regularisation/${id}/reject`);  toast.success('Rejected');  load(); };

    return (
        <div>
            <PageHeader title="Attendance Regularisation" subtitle="Request corrections for missed or incorrect attendance">
                <Btn variant="primary" onClick={() => setModal(true)}><Plus size={15}/>New Request</Btn>
            </PageHeader>

            <Card>
                <Table
                    columns={[
                        { key:'employee', label:'Employee', render:r => (
                                <span style={{ fontWeight:600 }}>{r.employee?.firstName} {r.employee?.lastName}</span>
                            )},
                        { key:'date', label:'Date', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13 }}>{r.date}</span>
                            )},
                        { key:'requestedCheckIn', label:'Req. Check In', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--teal)' }}>{r.requestedCheckIn}</span>
                            )},
                        { key:'requestedCheckOut', label:'Req. Check Out', nowrap:true, render:r => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--text2)' }}>{r.requestedCheckOut}</span>
                            )},
                        { key:'reason', label:'Reason', render:r => (
                                <span style={{ color:'var(--text2)', fontSize:13 }}>{r.reason||'—'}</span>
                            )},
                        { key:'appliedDate', label:'Applied', muted:true, nowrap:true },
                        { key:'status', label:'Status', render:r => {
                                const m = statusMeta[r.status]||statusMeta.PENDING;
                                return <Badge label={m.label} color={m.color}/>;
                            }},
                    ]}
                    data={records}
                    emptyText="No regularisation requests."
                    actions={canApprove ? r => r.status === 'PENDING' ? [
                        <Btn key="a" variant="teal"   size="sm" onClick={() => approve(r.id)}><CheckCircle2 size={13}/> Approve</Btn>,
                        <Btn key="r" variant="danger" size="sm" onClick={() => reject(r.id)}><XCircle size={13}/> Reject</Btn>,
                    ] : [] : null}
                />
            </Card>

            <Modal open={modal} onClose={() => setModal(false)} title="Attendance Regularisation Request" width={480}>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <Input label="Date *" type="date" value={form.date} onChange={e => setForm({...form,date:e.target.value})}/>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                        <Input label="Requested Check In *"  type="time" value={form.requestedCheckIn}  onChange={e => setForm({...form,requestedCheckIn:e.target.value})}/>
                        <Input label="Requested Check Out *" type="time" value={form.requestedCheckOut} onChange={e => setForm({...form,requestedCheckOut:e.target.value})}/>
                    </div>
                    <Textarea label="Reason *" value={form.reason} onChange={e => setForm({...form,reason:e.target.value})} placeholder="Explain why regularisation is needed..."/>
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={apply} disabled={saving}>{saving?'Submitting…':'Submit Request'}</Btn>
                </div>
            </Modal>
        </div>
    );
}