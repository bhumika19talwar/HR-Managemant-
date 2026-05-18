import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, Search, UserCheck, UserX } from 'lucide-react';
import { Card, Badge, Btn, Modal, Input, Select, PageHeader, Table } from '../components/ui';

const EMPTY = { firstName:'', lastName:'', email:'', phone:'', department:'', designation:'', salary:'', joiningDate:'', status:'ACTIVE', employeeCode:'' };

const DEPTS = ['Engineering','HR','Finance','Marketing','Operations','Sales','Design','Legal'];

export default function Employees() {
    const [employees, setEmployees] = useState([]);
    const [filtered,  setFiltered]  = useState([]);
    const [modal, setModal] = useState(false);
    const [form,  setForm]  = useState(EMPTY);
    const [editId,setEditId]= useState(null);
    const [search,setSearch]= useState('');
    const [saving,setSaving]= useState(false);

    const load = () => api.get('/employees').then(r => { setEmployees(r.data); setFiltered(r.data); });
    useEffect(() => { load(); }, []);

    useEffect(() => {
        const q = search.toLowerCase();
        setFiltered(employees.filter(e =>
            `${e.firstName} ${e.lastName} ${e.email} ${e.department} ${e.designation} ${e.employeeCode}`.toLowerCase().includes(q)
        ));
    }, [search, employees]);

    const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal(true); };
    const openEdit = e  => { setForm({...e, joiningDate:e.joiningDate||''}); setEditId(e.id); setModal(true); };

    const save = async () => {
        if (!form.firstName || !form.lastName) return toast.error('First and last name are required');
        setSaving(true);
        try {
            if (editId) await api.put(`/employees/${editId}`, form);
            else        await api.post('/employees', form);
            toast.success(editId ? 'Employee updated successfully' : 'Employee added successfully');
            setModal(false); load();
        } catch { toast.error('Failed to save employee'); }
        finally { setSaving(false); }
    };

    const del = async e => {
        if (!window.confirm(`Delete ${e.firstName} ${e.lastName}?`)) return;
        await api.delete(`/employees/${e.id}`);
        toast.success('Employee removed');
        load();
    };

    const active   = employees.filter(e => e.status === 'ACTIVE').length;
    const inactive = employees.filter(e => e.status !== 'ACTIVE').length;

    return (
        <div>
            <PageHeader title="Employees" subtitle={`${employees.length} total · ${active} active · ${inactive} inactive`}>
                <Btn variant="primary" onClick={openAdd}><Plus size={15}/> Add Employee</Btn>
            </PageHeader>

            {/* Summary strip */}
            <div style={{ display:'flex', gap:14, marginBottom:22 }}>
                {[
                    { label:'Total', value:employees.length, color:'var(--text)' },
                    { label:'Active', value:active, color:'var(--teal)' },
                    { label:'Inactive', value:inactive, color:'var(--red)' },
                    { label:'Departments', value:[...new Set(employees.map(e=>e.department).filter(Boolean))].length, color:'var(--blue)' },
                ].map(s => (
                    <div key={s.label} className="fade-up" style={{
                        padding:'12px 20px', background:'var(--surface)', border:'1px solid var(--border)',
                        borderRadius:12, display:'flex', alignItems:'center', gap:10,
                    }}>
                        <span style={{ fontSize:20, fontWeight:800, color:s.color }}>{s.value}</span>
                        <span style={{ fontSize:12.5, color:'var(--text2)' }}>{s.label}</span>
                    </div>
                ))}
            </div>

            <Card>
                {/* Search bar */}
                <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', display:'flex', gap:12, alignItems:'center' }}>
                    <div style={{ position:'relative', flex:1 }}>
                        <Search size={15} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text3)' }}/>
                        <input
                            placeholder="Search by name, email, department, code…"
                            value={search} onChange={e => setSearch(e.target.value)}
                            style={{
                                width:'100%', padding:'9px 14px 9px 36px',
                                background:'var(--surface2)', border:'1px solid var(--border)',
                                borderRadius:10, color:'var(--text)', fontSize:13.5, outline:'none',
                            }}
                        />
                    </div>
                    <div style={{ fontSize:12.5, color:'var(--text3)', whiteSpace:'nowrap' }}>{filtered.length} results</div>
                </div>

                <Table
                    columns={[
                        { key:'employeeCode', label:'Code', nowrap:true, render:e => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12.5, color:'var(--gold)', fontWeight:600 }}>
                {e.employeeCode || `EMP${String(e.id).padStart(3,'0')}`}
              </span>
                            )},
                        { key:'name', label:'Employee', render:e => (
                                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                                    <div style={{
                                        width:34, height:34, borderRadius:9, flexShrink:0,
                                        background:'var(--blue-dim)', border:'1px solid rgba(77,142,240,0.2)',
                                        display:'flex', alignItems:'center', justifyContent:'center',
                                        fontSize:13, fontWeight:700, color:'var(--blue)',
                                    }}>
                                        {(e.firstName||'?').charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight:600, fontSize:13.5 }}>{e.firstName} {e.lastName}</div>
                                        <div style={{ fontSize:12, color:'var(--text3)' }}>{e.email || '—'}</div>
                                    </div>
                                </div>
                            )},
                        { key:'department', label:'Department', muted:true },
                        { key:'designation',label:'Designation', muted:true },
                        { key:'salary', label:'Salary', nowrap:true, render:e => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, color:'var(--teal)', fontWeight:600 }}>
                ₹{Number(e.salary||0).toLocaleString('en-IN')}
              </span>
                            )},
                        { key:'joiningDate', label:'Joined', muted:true, nowrap:true },
                        { key:'status', label:'Status', render:e => (
                                <Badge label={e.status} color={e.status==='ACTIVE'?'var(--teal)':'var(--red)'}/>
                            )},
                    ]}
                    data={filtered}
                    emptyText="No employees found. Add your first team member."
                    actions={e => [
                        <Btn key="e" variant="ghost" size="sm" onClick={() => openEdit(e)}><Edit2 size={13}/></Btn>,
                        <Btn key="d" variant="danger" size="sm" onClick={() => del(e)}><Trash2 size={13}/></Btn>,
                    ]}
                />
            </Card>

            {/* Modal */}
            <Modal open={modal} onClose={() => setModal(false)} title={editId ? 'Edit Employee' : 'Add New Employee'} width={600}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    <Input label="First Name *"    value={form.firstName}     onChange={e=>setForm({...form,firstName:e.target.value})}    placeholder="John" />
                    <Input label="Last Name *"     value={form.lastName}      onChange={e=>setForm({...form,lastName:e.target.value})}     placeholder="Doe" />
                    <Input label="Email"           value={form.email}         onChange={e=>setForm({...form,email:e.target.value})}        type="email" placeholder="john@company.com"/>
                    <Input label="Phone"           value={form.phone}         onChange={e=>setForm({...form,phone:e.target.value})}        placeholder="+91 98765 43210"/>
                    <Select label="Department"     value={form.department}    onChange={e=>setForm({...form,department:e.target.value})}>
                        <option value="">Select department</option>
                        {DEPTS.map(d=><option key={d}>{d}</option>)}
                    </Select>
                    <Input label="Designation"     value={form.designation}   onChange={e=>setForm({...form,designation:e.target.value})}  placeholder="Senior Engineer"/>
                    <Input label="Salary (₹)"      value={form.salary}        onChange={e=>setForm({...form,salary:e.target.value})}       type="number" placeholder="50000"/>
                    <Input label="Employee Code"   value={form.employeeCode}  onChange={e=>setForm({...form,employeeCode:e.target.value})} placeholder="EMP001"/>
                    <Input label="Joining Date"    value={form.joiningDate}   onChange={e=>setForm({...form,joiningDate:e.target.value})}  type="date"/>
                    <Select label="Status"         value={form.status}        onChange={e=>setForm({...form,status:e.target.value})}>
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                    </Select>
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={save} disabled={saving}>{saving?'Saving…':'Save Employee'}</Btn>
                </div>
            </Modal>
        </div>
    );
}