import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Save, Stethoscope } from 'lucide-react';
import { Card, Btn, Input, Select, PageHeader } from '../components/ui';

export default function Medical() {
    const [employees, setEmployees] = useState([]);
    const [selEmp,    setSelEmp]    = useState('');
    const [info,      setInfo]      = useState({});
    const [saving,    setSaving]    = useState(false);
    const role  = localStorage.getItem('hrms_role');
    const empId = localStorage.getItem('hrms_empId');
    const canEdit = ['ADMIN','HR_MANAGER'].includes(role);

    useEffect(() => {
        if (canEdit) {
            api.get('/employees').then(r => setEmployees(r.data));
        } else if (empId) {
            setSelEmp(empId);
            api.get(`/medical/employee/${empId}`).then(r => setInfo(r.data)).catch(() => setInfo({}));
        }
    }, []);

    useEffect(() => {
        if (selEmp) api.get(`/medical/employee/${selEmp}`).then(r => setInfo(r.data)).catch(() => setInfo({}));
    }, [selEmp]);

    const save = async () => {
        if (!selEmp) return toast.error('Select an employee');
        setSaving(true);
        try {
            await api.post(`/medical/employee/${selEmp}`, info);
            toast.success('Medical info saved');
        } catch { toast.error('Failed to save'); }
        finally { setSaving(false); }
    };

    const field = (key) => ({
        value: info[key]||'',
        onChange: e => setInfo({...info,[key]:e.target.value}),
        style: { pointerEvents: canEdit ? 'auto' : 'none', opacity: canEdit ? 1 : 0.8 }
    });

    const Section = ({ title, children }) => (
        <div style={{ marginBottom:24 }}>
            <div style={{ fontSize:13, fontWeight:700, color:'var(--gold)', letterSpacing:'0.5px', textTransform:'uppercase', marginBottom:16, paddingBottom:8, borderBottom:'1px solid var(--border)' }}>
                {title}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                {children}
            </div>
        </div>
    );

    return (
        <div>
            <PageHeader title="Medical Information" subtitle="Employee health records and emergency contacts">
                {canEdit && <Btn variant="primary" onClick={save} disabled={saving}><Save size={15}/>{saving?'Saving…':'Save Changes'}</Btn>}
            </PageHeader>

            {canEdit && (
                <div style={{ marginBottom:20 }}>
                    <select
                        value={selEmp} onChange={e => setSelEmp(e.target.value)}
                        style={{ padding:'10px 14px', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:10, color:'var(--text)', fontSize:13.5, outline:'none', minWidth:280 }}
                    >
                        <option value="">Select employee to view/edit...</option>
                        {employees.map(e => <option key={e.id} value={e.id}>{e.firstName} {e.lastName} — {e.department||'N/A'}</option>)}
                    </select>
                </div>
            )}

            {selEmp ? (
                <Card style={{ padding:28 }}>
                    <Section title="Basic Health Info">
                        <Select label="Blood Group" {...field('bloodGroup')}>
                            <option value="">Select...</option>
                            {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(b => <option key={b}>{b}</option>)}
                        </Select>
                        <Input label="Allergies" {...field('allergies')} placeholder="e.g. Penicillin, Dust"/>
                        <Input label="Chronic Conditions" {...field('chronicConditions')} placeholder="e.g. Diabetes, Hypertension"/>
                        <Input label="Current Medications" {...field('medications')} placeholder="List any medications"/>
                    </Section>

                    <Section title="Emergency Contact">
                        <Input label="Contact Name" {...field('emergencyContactName')} placeholder="Full name"/>
                        <Input label="Contact Phone" {...field('emergencyContactPhone')} placeholder="+91 98765 43210"/>
                        <Input label="Relationship" {...field('emergencyContactRelation')} placeholder="e.g. Spouse, Parent"/>
                    </Section>

                    <Section title="Insurance Details">
                        <Input label="Insurance Provider" {...field('insuranceProvider')} placeholder="e.g. Star Health"/>
                        <Input label="Policy Number" {...field('insurancePolicyNumber')} placeholder="Policy number"/>
                    </Section>

                    <Section title="Doctor Information">
                        <Input label="Doctor Name" {...field('doctorName')} placeholder="Dr. Full Name"/>
                        <Input label="Doctor Phone" {...field('doctorPhone')} placeholder="+91 98765 43210"/>
                    </Section>

                    <div>
                        <label style={{ fontSize:12, color:'var(--text2)', display:'block', marginBottom:6, fontWeight:500 }}>Additional Notes</label>
                        <textarea
                            {...field('notes')}
                            placeholder="Any other medical information..."
                            style={{ width:'100%', padding:'10px 14px', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text)', fontSize:13.5, outline:'none', resize:'vertical', minHeight:80 }}
                        />
                    </div>

                    {canEdit && (
                        <div style={{ marginTop:24, display:'flex', justifyContent:'flex-end' }}>
                            <Btn variant="primary" onClick={save} disabled={saving}><Save size={15}/>{saving?'Saving…':'Save Medical Info'}</Btn>
                        </div>
                    )}
                </Card>
            ) : (
                <div style={{ textAlign:'center', padding:60, color:'var(--text3)' }}>
                    <Stethoscope size={48} style={{ marginBottom:12, opacity:0.3 }}/>
                    <div style={{ fontSize:16, fontWeight:600, marginBottom:6 }}>Select an Employee</div>
                    <div style={{ fontSize:13 }}>Choose an employee from the dropdown to view or edit their medical information</div>
                </div>
            )}
        </div>
    );
}