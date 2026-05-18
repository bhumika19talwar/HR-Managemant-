import React, { useState } from 'react';
import { Megaphone, Plus, X } from 'lucide-react';
import { Card, Btn, Modal, Input, Textarea, PageHeader, Badge } from '../components/ui';

const SAMPLE = [
    { id:1, title:'Office Closed — Diwali', body:'The office will remain closed on November 8-9 for Diwali celebrations. Wishing everyone a happy and safe Diwali!', type:'HOLIDAY', date:'2026-10-30', author:'Admin' },
    { id:2, title:'New Leave Policy Effective December 2026', body:'Please note that the updated leave policy will come into effect from December 1st. Key changes include additional 2 days of annual leave for employees completing 3+ years.', type:'POLICY', date:'2026-10-25', author:'HR Manager' },
    { id:3, title:'Q3 Performance Reviews Starting November', body:'Performance review cycle for Q3 will begin on November 15th. All managers are requested to complete self-assessments by November 10th.', type:'GENERAL', date:'2026-10-20', author:'Admin' },
    { id:4, title:'New Health Insurance Plan', body:'We have upgraded our group health insurance to cover OPD expenses up to ₹15,000 per year. Details shared via email.', type:'BENEFIT', date:'2026-10-15', author:'HR Manager' },
];

const typeColors = { HOLIDAY:'var(--gold)', POLICY:'var(--blue)', GENERAL:'var(--teal)', BENEFIT:'var(--amber)', URGENT:'var(--red)' };

export default function Announcements() {
    const [announcements, setAnnouncements] = useState(SAMPLE);
    const [modal, setModal] = useState(false);
    const [form,  setForm]  = useState({ title:'', body:'', type:'GENERAL' });
    const role = localStorage.getItem('hrms_role');
    const canPost = ['ADMIN','HR_MANAGER'].includes(role);
    const username = localStorage.getItem('hrms_username');

    const post = () => {
        if (!form.title || !form.body) return;
        setAnnouncements([{
            id: Date.now(), ...form,
            date: new Date().toISOString().slice(0,10),
            author: username,
        }, ...announcements]);
        setModal(false); setForm({ title:'', body:'', type:'GENERAL' });
    };

    const del = id => setAnnouncements(announcements.filter(a => a.id !== id));

    return (
        <div>
            <PageHeader title="Announcements" subtitle="Company-wide news and updates">
                {canPost && <Btn variant="primary" onClick={() => setModal(true)}><Plus size={15}/>Post Announcement</Btn>}
            </PageHeader>

            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                {announcements.map(a => (
                    <Card key={a.id} style={{ padding:24 }}>
                        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16 }}>
                            <div style={{ display:'flex', gap:14, flex:1 }}>
                                <div style={{
                                    width:44, height:44, borderRadius:12, flexShrink:0,
                                    background:(typeColors[a.type]||'var(--text2)')+'22',
                                    border:`1px solid ${typeColors[a.type]||'var(--text2)'}33`,
                                    display:'flex', alignItems:'center', justifyContent:'center',
                                }}>
                                    <Megaphone size={18} color={typeColors[a.type]||'var(--text2)'}/>
                                </div>
                                <div style={{ flex:1 }}>
                                    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6, flexWrap:'wrap' }}>
                                        <span style={{ fontSize:16, fontWeight:700 }}>{a.title}</span>
                                        <Badge label={a.type} color={typeColors[a.type]||'var(--text2)'}/>
                                    </div>
                                    <p style={{ color:'var(--text2)', fontSize:13.5, lineHeight:1.7, marginBottom:10 }}>{a.body}</p>
                                    <div style={{ fontSize:12, color:'var(--text3)' }}>
                                        Posted by <span style={{ color:'var(--text2)', fontWeight:600 }}>{a.author}</span> · {a.date}
                                    </div>
                                </div>
                            </div>
                            {canPost && (
                                <button onClick={() => del(a.id)} style={{ background:'none', border:'none', color:'var(--text3)', cursor:'pointer', padding:4 }}>
                                    <X size={16}/>
                                </button>
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            <Modal open={modal} onClose={() => setModal(false)} title="Post Announcement" width={520}>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <Input label="Title *" value={form.title} onChange={e => setForm({...form,title:e.target.value})} placeholder="Announcement title..."/>
                    <div>
                        <label style={{ fontSize:12, color:'var(--text2)', display:'block', marginBottom:6, fontWeight:500 }}>Type</label>
                        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                            {['GENERAL','HOLIDAY','POLICY','BENEFIT','URGENT'].map(t => (
                                <button key={t} onClick={() => setForm({...form,type:t})} style={{
                                    padding:'6px 14px', borderRadius:99, fontSize:12, fontWeight:600, cursor:'pointer',
                                    background: form.type===t ? (typeColors[t]+'33') : 'var(--surface2)',
                                    border: `1px solid ${form.type===t ? typeColors[t]+'66' : 'var(--border)'}`,
                                    color: form.type===t ? typeColors[t] : 'var(--text2)',
                                }}>{t}</button>
                            ))}
                        </div>
                    </div>
                    <Textarea label="Message *" value={form.body} onChange={e => setForm({...form,body:e.target.value})} placeholder="Write your announcement..." style={{ minHeight:120 }}/>
                </div>
                <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={post}>Post Announcement</Btn>
                </div>
            </Modal>
        </div>
    );
}