import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, Download, FileSpreadsheet, Wallet } from 'lucide-react';
import { Card, Btn, Modal, Select, PageHeader, Table, Badge } from '../components/ui';
import { Input } from '../components/ui';

export default function Payroll() {
    const [payrolls,  setPayrolls]  = useState([]);
    const [employees, setEmployees] = useState([]);
    const [modal,     setModal]     = useState(false);
    const [form,      setForm]      = useState({ employeeId:'', month:'' });
    const [saving,    setSaving]    = useState(false);

    const load = () => api.get('/payroll').then(r => setPayrolls(r.data));
    useEffect(() => { load(); api.get('/employees').then(r => setEmployees(r.data)); }, []);

    const generate = async () => {
        if (!form.employeeId || !form.month) return toast.error('Select employee and month');
        setSaving(true);
        try {
            await api.post('/payroll/generate', { ...form, month: form.month });
            toast.success('Payroll generated successfully');
            setModal(false); setForm({ employeeId:'', month:'' }); load();
        } catch { toast.error('Failed to generate payroll'); }
        finally { setSaving(false); }
    };

    const totalNet = payrolls.reduce((s,p) => s + (p.netSalary||0), 0);
    const thisMonth = new Date().toISOString().slice(0,7);
    const monthPay = payrolls.filter(p => p.month === thisMonth);
    const monthNet = monthPay.reduce((s,p) => s + (p.netSalary||0), 0);

    return (
        <div>
            <PageHeader title="Payroll Management" subtitle={`${payrolls.length} payroll records · ₹${(totalNet/100000).toFixed(2)}L total`}>
                <Btn variant="teal" onClick={() => window.open('http://localhost:8080/api/payroll/export/excel','_blank')}>
                    <FileSpreadsheet size={15}/> Export Excel
                </Btn>
                <Btn variant="primary" onClick={() => setModal(true)}>
                    <Plus size={15}/> Generate Payroll
                </Btn>
            </PageHeader>

            {/* Summary cards */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:14, marginBottom:22 }}>
                {[
                    { label:'Total Records',  value:payrolls.length,                         color:'var(--blue)' },
                    { label:'This Month',     value:monthPay.length,                         color:'var(--gold)' },
                    { label:'Month Payout',   value:`₹${(monthNet/100000).toFixed(1)}L`,     color:'var(--teal)' },
                    { label:'All-time Total', value:`₹${(totalNet/100000).toFixed(1)}L`,     color:'var(--amber)' },
                ].map(s => (
                    <div key={s.label} style={{
                        padding:'16px 20px', background:'var(--surface)', border:'1px solid var(--border)',
                        borderRadius:14, borderLeft:`3px solid ${s.color}`,
                    }}>
                        <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.value}</div>
                        <div style={{ fontSize:12.5, color:'var(--text2)', marginTop:4 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            <Card>
                <Table
                    columns={[
                        { key:'employee', label:'Employee', render:p => (
                                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                                    <div style={{
                                        width:32, height:32, borderRadius:8, background:'var(--gold-glow)',
                                        border:'1px solid rgba(201,168,76,0.2)',
                                        display:'flex', alignItems:'center', justifyContent:'center',
                                        fontSize:13, fontWeight:700, color:'var(--gold)',
                                    }}>
                                        {(p.employee?.firstName||'?').charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight:600 }}>{p.employee?.firstName} {p.employee?.lastName}</div>
                                        <div style={{ fontSize:12, color:'var(--text3)' }}>{p.employee?.department||'—'}</div>
                                    </div>
                                </div>
                            )},
                        { key:'month', label:'Month', nowrap:true, render:p => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, fontWeight:600 }}>{p.month}</span>
                            )},
                        { key:'basicSalary', label:'Basic', nowrap:true, render:p => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--text2)', fontSize:13 }}>₹{Number(p.basicSalary||0).toLocaleString('en-IN')}</span>
                            )},
                        { key:'hra', label:'HRA', nowrap:true, render:p => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--text2)', fontSize:13 }}>₹{Number(p.hra||0).toLocaleString('en-IN')}</span>
                            )},
                        { key:'deductions', label:'Deductions', nowrap:true, render:p => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--red)', fontSize:13 }}>-₹{Number(p.deductions||0).toLocaleString('en-IN')}</span>
                            )},
                        { key:'netSalary', label:'Net Salary', nowrap:true, render:p => (
                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--teal)', fontWeight:800, fontSize:14 }}>₹{Number(p.netSalary||0).toLocaleString('en-IN')}</span>
                            )},
                        { key:'status', label:'Status', render:p => (
                                <Badge label={p.status} color={p.status==='PAID'?'var(--teal)':'var(--amber)'}/>
                            )},
                    ]}
                    data={payrolls}
                    emptyText="No payroll records. Generate payroll for your employees."
                    actions={p => [
                        <Btn key="d" variant="blue" size="sm"
                             onClick={() => window.open(`http://localhost:8080/api/payroll/${p.id}/pdf`,'_blank')}>
                            <Download size={13}/> Payslip
                        </Btn>
                    ]}
                />
            </Card>

            <Modal open={modal} onClose={() => setModal(false)} title="Generate Payroll" width={440}>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <Select label="Employee *" value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}>
                        <option value="">Select employee…</option>
                        {employees.map(e => (
                            <option key={e.id} value={e.id}>{e.firstName} {e.lastName} — ₹{Number(e.salary||0).toLocaleString('en-IN')}</option>
                        ))}
                    </Select>
                    <Input label="Month *" type="month" value={form.month} onChange={e=>setForm({...form,month:e.target.value})}/>
                    {form.employeeId && (
                        <div style={{ padding:14, background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:10, fontSize:13 }}>
                            {(() => {
                                const emp = employees.find(e=>String(e.id)===String(form.employeeId));
                                if (!emp) return null;
                                const basic = emp.salary||0;
                                const hra   = basic*.4;
                                const allow = basic*.1;
                                const ded   = basic*.12;
                                const net   = basic+hra+allow-ded;
                                return (
                                    <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                                        <div style={{ fontSize:11.5, color:'var(--text3)', fontWeight:700, letterSpacing:'0.8px', marginBottom:4 }}>SALARY PREVIEW</div>
                                        {[['Basic',basic,'var(--text)'],['HRA (40%)',hra,'var(--text2)'],['Allowances (10%)',allow,'var(--text2)'],['Deductions (12%)',-ded,'var(--red)'],['Net Salary',net,'var(--teal)']].map(([l,v,c])=>(
                                            <div key={l} style={{ display:'flex', justifyContent:'space-between' }}>
                                                <span style={{ color:'var(--text2)' }}>{l}</span>
                                                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:c, fontWeight: l.includes('Net')?800:400 }}>
                          ₹{Math.abs(v).toLocaleString('en-IN')}
                        </span>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })()}
                        </div>
                    )}
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={generate} disabled={saving}>{saving?'Generating…':'Generate Payroll'}</Btn>
                </div>
            </Modal>
        </div>
    );
}