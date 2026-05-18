import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, Package } from 'lucide-react';
import { Card, Badge, Btn, Modal, Input, Select, PageHeader, Table } from '../components/ui';

const typeColors = { LAPTOP:'var(--blue)', PHONE:'var(--teal)', VEHICLE:'var(--amber)', FURNITURE:'var(--gold)', OTHER:'var(--text2)' };
const condColors = { GOOD:'var(--teal)', FAIR:'var(--amber)', DAMAGED:'var(--red)' };
const statusColors = { ASSIGNED:'var(--teal)', RETURNED:'var(--text2)', LOST:'var(--red)' };

const EMPTY = { employeeId:'', assetName:'', assetType:'LAPTOP', assetCode:'', serialNumber:'', brand:'', model:'', assignedDate:'', condition:'GOOD', status:'ASSIGNED', notes:'' };

export default function Assets() {
    const [assets,    setAssets]    = useState([]);
    const [employees, setEmployees] = useState([]);
    const [modal,     setModal]     = useState(false);
    const [form,      setForm]      = useState(EMPTY);
    const [editId,    setEditId]    = useState(null);
    const role  = localStorage.getItem('hrms_role');
    const empId = localStorage.getItem('hrms_empId');
    const canEdit = ['ADMIN','HR_MANAGER'].includes(role);

    const load = () => {
        if (canEdit) api.get('/assets').then(r => setAssets(r.data));
        else if (empId) api.get(`/assets/employee/${empId}`).then(r => setAssets(r.data));
    };

    useEffect(() => {
        load();
        if (canEdit) api.get('/employees').then(r => setEmployees(r.data));
    }, []);

    const save = async () => {
        if (!form.assetName || !form.employeeId) return toast.error('Asset name and employee are required');
        try {
            if (editId) await api.put(`/assets/${editId}`, form);
            else        await api.post('/assets', form);
            toast.success(editId ? 'Asset updated' : 'Asset assigned');
            setModal(false); setForm(EMPTY); setEditId(null); load();
        } catch { toast.error('Failed to save asset'); }
    };

    const del = async id => {
        if (!window.confirm('Remove this asset?')) return;
        await api.delete(`/assets/${id}`);
        toast.success('Asset removed'); load();
    };

    const openEdit = a => {
        setForm({
            employeeId: a.employee?.id||'',
            assetName: a.assetName||'', assetType: a.assetType||'LAPTOP',
            assetCode: a.assetCode||'', serialNumber: a.serialNumber||'',
            brand: a.brand||'', model: a.model||'',
            assignedDate: a.assignedDate||'', condition: a.condition||'GOOD',
            status: a.status||'ASSIGNED', notes: a.notes||'',
        });
        setEditId(a.id); setModal(true);
    };

    return (
        <div>
            <PageHeader title="Asset Management" subtitle={`${assets.length} assets tracked`}>
                {canEdit && <Btn variant="primary" onClick={() => { setForm(EMPTY); setEditId(null); setModal(true); }}><Plus size={15}/>Assign Asset</Btn>}
            </PageHeader>

            {/* Summary */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
                {[
                    { label:'Total Assets',    value:assets.length,                                      color:'var(--blue)' },
                    { label:'Assigned',        value:assets.filter(a=>a.status==='ASSIGNED').length,     color:'var(--teal)' },
                    { label:'Returned',        value:assets.filter(a=>a.status==='RETURNED').length,     color:'var(--text2)' },
                    { label:'Lost/Damaged',    value:assets.filter(a=>a.status==='LOST'||a.condition==='DAMAGED').length, color:'var(--red)' },
                ].map(s => (
                    <div key={s.label} style={{ padding:'16px 20px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, borderLeft:`3px solid ${s.color}` }}>
                        <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.value}</div>
                        <div style={{ fontSize:12.5, color:'var(--text2)', marginTop:4 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            <Card>
                <Table
                    columns={[
                        { key:'asset', label:'Asset', render:a => (
                                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                                    <div style={{ width:34, height:34, borderRadius:9, background:'var(--blue-dim)', border:'1px solid rgba(77,142,240,0.2)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                                        <Package size={15} color="var(--blue)"/>
                                    </div>
                                    <div>
                                        <div style={{ fontWeight:600 }}>{a.assetName}</div>
                                        <div style={{ fontSize:12, color:'var(--text3)' }}>{a.brand} {a.model}</div>
                                    </div>
                                </div>
                            )},
                        { key:'assetType', label:'Type', render:a => <Badge label={a.assetType} color={typeColors[a.assetType]||'var(--text2)'}/>},
                        { key:'assetCode', label:'Code', nowrap:true, render:a => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'var(--gold)' }}>{a.assetCode||'—'}</span>
                            )},
                        { key:'employee', label:'Assigned To', render:a => (
                                <span style={{ fontWeight:500 }}>{a.employee?.firstName} {a.employee?.lastName}</span>
                            )},
                        { key:'assignedDate', label:'Assigned Date', muted:true, nowrap:true },
                        { key:'condition', label:'Condition', render:a => <Badge label={a.condition} color={condColors[a.condition]||'var(--text2)'}/>},
                        { key:'status', label:'Status', render:a => <Badge label={a.status} color={statusColors[a.status]||'var(--text2)'}/>},
                    ]}
                    data={assets}
                    emptyText="No assets found."
                    actions={canEdit ? a => [
                        <Btn key="e" variant="ghost"  size="sm" onClick={() => openEdit(a)}><Edit2 size={13}/></Btn>,
                        <Btn key="d" variant="danger" size="sm" onClick={() => del(a.id)}><Trash2 size={13}/></Btn>,
                    ] : null}
                />
            </Card>

            <Modal open={modal} onClose={() => setModal(false)} title={editId ? 'Edit Asset' : 'Assign Asset'} width={580}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    {canEdit && (
                        <div style={{ gridColumn:'1/-1' }}>
                            <Select label="Assign To Employee *" value={form.employeeId} onChange={e => setForm({...form,employeeId:e.target.value})}>
                                <option value="">Select employee...</option>
                                {employees.map(e => <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>)}
                            </Select>
                        </div>
                    )}
                    <Input label="Asset Name *" value={form.assetName} onChange={e => setForm({...form,assetName:e.target.value})} placeholder="e.g. MacBook Pro"/>
                    <Select label="Asset Type" value={form.assetType} onChange={e => setForm({...form,assetType:e.target.value})}>
                        <option value="LAPTOP">Laptop</option>
                        <option value="PHONE">Phone</option>
                        <option value="VEHICLE">Vehicle</option>
                        <option value="FURNITURE">Furniture</option>
                        <option value="OTHER">Other</option>
                    </Select>
                    <Input label="Asset Code" value={form.assetCode} onChange={e => setForm({...form,assetCode:e.target.value})} placeholder="AST-001"/>
                    <Input label="Serial Number" value={form.serialNumber} onChange={e => setForm({...form,serialNumber:e.target.value})} placeholder="SN123456"/>
                    <Input label="Brand" value={form.brand} onChange={e => setForm({...form,brand:e.target.value})} placeholder="Apple"/>
                    <Input label="Model" value={form.model} onChange={e => setForm({...form,model:e.target.value})} placeholder="MacBook Pro 14"/>
                    <Input label="Assigned Date" type="date" value={form.assignedDate} onChange={e => setForm({...form,assignedDate:e.target.value})}/>
                    <Select label="Condition" value={form.condition} onChange={e => setForm({...form,condition:e.target.value})}>
                        <option value="GOOD">Good</option>
                        <option value="FAIR">Fair</option>
                        <option value="DAMAGED">Damaged</option>
                    </Select>
                    <Select label="Status" value={form.status} onChange={e => setForm({...form,status:e.target.value})}>
                        <option value="ASSIGNED">Assigned</option>
                        <option value="RETURNED">Returned</option>
                        <option value="LOST">Lost</option>
                    </Select>
                    <div style={{ gridColumn:'1/-1' }}>
                        <Input label="Notes" value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} placeholder="Any additional notes..."/>
                    </div>
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={save}>Save Asset</Btn>
                </div>
            </Modal>
        </div>
    );
}