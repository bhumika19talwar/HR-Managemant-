import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Save, UserCircle } from 'lucide-react';
import { Card, Btn, Input, PageHeader } from '../components/ui';

export default function Profile() {
    const [emp,    setEmp]    = useState(null);
    const [saving, setSaving] = useState(false);
    const empId   = localStorage.getItem('hrms_empId');
    const role    = localStorage.getItem('hrms_role');
    const username= localStorage.getItem('hrms_username');

    useEffect(() => {
        if (empId) api.get(`/employees/${empId}`).then(r => setEmp(r.data)).catch(() => {});
    }, []);

    const save = async () => {
        if (!empId || !emp) return;
        setSaving(true);
        try {
            await api.put(`/employees/${empId}`, emp);
            toast.success('Profile updated');
        } catch { toast.error('Failed to update'); }
        finally { setSaving(false); }
    };

    const rc = { ADMIN:'#c9a84c', HR_MANAGER:'#4d8ef0', EMPLOYEE:'#0dd9b4' };
    const color = rc[role]||'#0dd9b4';

    return (
        <div>
            <PageHeader title="My Profile" subtitle="Your personal information and details"/>

            <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:20 }}>
                {/* Avatar card */}
                <div>
                    <Card style={{ padding:24, textAlign:'center' }}>
                        <div style={{
                            width:80, height:80, borderRadius:20, margin:'0 auto 16px',
                            background:`linear-gradient(135deg,${color}33,${color}55)`,
                            border:`2px solid ${color}44`,
                            display:'flex', alignItems:'center', justifyContent:'center',
                            fontSize:32, fontWeight:800, color,
                        }}>
                            {username?.charAt(0).toUpperCase()}
                        </div>
                        <div style={{ fontSize:18, fontWeight:800, marginBottom:4 }}>{username}</div>
                        <div style={{ fontSize:12, fontWeight:600, padding:'4px 12px', borderRadius:99, display:'inline-block', background:color+'22', color }}>{role?.replace('_',' ')}</div>

                        {emp && (
                            <div style={{ marginTop:20, textAlign:'left', display:'flex', flexDirection:'column', gap:10 }}>
                                {[
                                    { label:'Employee Code', value:emp.employeeCode||`EMP${empId}` },
                                    { label:'Department',    value:emp.department||'—' },
                                    { label:'Designation',   value:emp.designation||'—' },
                                    { label:'Joined',        value:emp.joiningDate||'—' },
                                    { label:'Status',        value:emp.status||'—' },
                                ].map(f => (
                                    <div key={f.label} style={{ padding:'8px 12px', background:'var(--surface2)', borderRadius:8 }}>
                                        <div style={{ fontSize:11, color:'var(--text3)', marginBottom:2 }}>{f.label}</div>
                                        <div style={{ fontSize:13, fontWeight:600 }}>{f.value}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>

                {/* Edit form */}
                <Card style={{ padding:28 }}>
                    {emp ? (
                        <>
                            <div style={{ fontSize:13, fontWeight:700, color:'var(--gold)', letterSpacing:'0.5px', textTransform:'uppercase', marginBottom:20, paddingBottom:10, borderBottom:'1px solid var(--border)' }}>
                                Personal Information
                            </div>
                            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:24 }}>
                                <Input label="First Name" value={emp.firstName||''} onChange={e => setEmp({...emp,firstName:e.target.value})}/>
                                <Input label="Last Name"  value={emp.lastName||''}  onChange={e => setEmp({...emp,lastName:e.target.value})}/>
                                <Input label="Email"      value={emp.email||''}     onChange={e => setEmp({...emp,email:e.target.value})} type="email"/>
                                <Input label="Phone"      value={emp.phone||''}     onChange={e => setEmp({...emp,phone:e.target.value})}/>
                            </div>
                            <div style={{ display:'flex', justifyContent:'flex-end' }}>
                                <Btn variant="primary" onClick={save} disabled={saving}><Save size={15}/>{saving?'Saving…':'Save Changes'}</Btn>
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign:'center', padding:40, color:'var(--text3)' }}>
                            <UserCircle size={48} style={{ marginBottom:12, opacity:0.3 }}/>
                            <div style={{ fontSize:15, fontWeight:600, marginBottom:6 }}>No Employee Record Linked</div>
                            <div style={{ fontSize:13 }}>Ask your admin to link your user account to an employee record</div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}