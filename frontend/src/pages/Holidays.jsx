import React, { useEffect, useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { Plus, Trash2, CalendarCheck } from 'lucide-react';
import { Card, Btn, Modal, Input, Select, PageHeader } from '../components/ui';

export default function Holidays() {
    const [holidays, setHolidays] = useState([]);
    const [modal,    setModal]    = useState(false);
    const [form,     setForm]     = useState({ name:'', date:'', type:'NATIONAL', description:'' });
    const role    = localStorage.getItem('hrms_role');
    const canEdit = ['ADMIN','HR_MANAGER'].includes(role);
    const today   = new Date().toISOString().slice(0, 10);

    const load = () => api.get('/holidays').then(r =>
        setHolidays(r.data.sort((a, b) => new Date(a.date) - new Date(b.date)))
    );
    useEffect(() => { load(); }, []);

    const save = async () => {
        if (!form.name || !form.date) return toast.error('Name and date are required');
        try {
            await api.post('/holidays', form);
            toast.success('Holiday added');
            setModal(false);
            setForm({ name:'', date:'', type:'NATIONAL', description:'' });
            load();
        } catch { toast.error('Failed to add holiday'); }
    };

    const del = async id => {
        if (!window.confirm('Delete this holiday?')) return;
        await api.delete(`/holidays/${id}`);
        toast.success('Holiday removed');
        load();
    };

    const upcoming     = holidays.filter(h => h.date >= today);
    const nextHoliday  = upcoming[0];
    const months       = [...new Set(holidays.map(h => h.date?.slice(0, 7)))];

    const getDaysLeft = (date) => {
        const diff = Math.ceil((new Date(date) - new Date(today)) / (1000 * 60 * 60 * 24));
        if (diff === 0)  return { label: '🎉 Today!',      color: 'var(--gold)'  };
        if (diff < 0)    return { label: `${Math.abs(diff)}d ago`, color: 'var(--text3)' };
        if (diff === 1)  return { label: 'Tomorrow',        color: 'var(--teal)'  };
        if (diff <= 7)   return { label: `In ${diff} days`, color: 'var(--amber)' };
        return           { label: `In ${diff} days`,        color: 'var(--text2)' };
    };

    return (
        <div>
            <PageHeader
                title="Holiday Calendar 2026"
                subtitle={`${holidays.length} holidays · ${upcoming.length} upcoming · ${holidays.length - upcoming.length} past`}
            >
                {canEdit && (
                    <Btn variant="primary" onClick={() => setModal(true)}>
                        <Plus size={15}/> Add Holiday
                    </Btn>
                )}
            </PageHeader>

            {/* Next holiday banner */}
            {nextHoliday && (
                <div style={{
                    padding: '20px 24px', marginBottom: 22,
                    background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.04))',
                    border: '1px solid rgba(201,168,76,0.25)', borderRadius: 16,
                    display: 'flex', alignItems: 'center', gap: 16,
                }}>
                    <CalendarCheck size={36} color="var(--gold)"/>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, color: 'var(--gold)', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: 4 }}>
                            Next Holiday
                        </div>
                        <div style={{ fontSize: 20, fontWeight: 800 }}>{nextHoliday.name}</div>
                        <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 3 }}>
                            {new Date(nextHoliday.date).toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
                            {nextHoliday.description ? ` · ${nextHoliday.description}` : ''}
                        </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        {(() => {
                            const d = getDaysLeft(nextHoliday.date);
                            return <div style={{ fontSize: 20, fontWeight: 800, color: d.color }}>{d.label}</div>;
                        })()}
                    </div>
                </div>
            )}

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
                {[
                    { label: 'Total Holidays',    value: holidays.length,                                color: 'var(--blue)'  },
                    { label: 'Upcoming',          value: upcoming.length,                                color: 'var(--teal)'  },
                    { label: 'National Holidays', value: holidays.filter(h => h.type==='NATIONAL').length, color: 'var(--gold)' },
                ].map(s => (
                    <div key={s.label} style={{
                        padding: '16px 20px', background: 'var(--surface)',
                        border: '1px solid var(--border)', borderRadius: 14,
                        borderLeft: `3px solid ${s.color}`,
                    }}>
                        <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--text2)', marginTop: 4 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Month-wise table */}
            {months.map(month => {
                const monthHolidays = holidays.filter(h => h.date?.startsWith(month));
                const [y, m]        = month.split('-');
                const monthName     = new Date(y, m - 1).toLocaleString('en-IN', { month: 'long', year: 'numeric' });
                const isPastMonth   = month < today.slice(0, 7);

                return (
                    <div key={month} style={{ marginBottom: 20 }}>
                        <div style={{
                            fontSize: 13, fontWeight: 700, marginBottom: 10, paddingLeft: 4,
                            color: isPastMonth ? 'var(--text3)' : 'var(--text2)',
                            display: 'flex', alignItems: 'center', gap: 8,
                        }}>
                            {monthName}
                            {isPastMonth && (
                                <span style={{
                                    fontSize: 11, padding: '2px 8px', borderRadius: 99,
                                    background: 'var(--surface2)', color: 'var(--text3)', fontWeight: 600,
                                }}>
                  Past
                </span>
                            )}
                        </div>

                        <Card>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
                                    <thead>
                                    <tr style={{ background: 'var(--surface2)' }}>
                                        {['Date', 'Day', 'Holiday', 'Description', 'Days Left'].map(h => (
                                            <th key={h} style={{
                                                padding: '12px 16px', textAlign: 'left',
                                                fontSize: 11, color: 'var(--text3)', fontWeight: 700,
                                                textTransform: 'uppercase', letterSpacing: '0.8px',
                                                borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap',
                                            }}>{h}</th>
                                        ))}
                                        {canEdit && <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}/>}
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {monthHolidays.map(h => {
                                        const isPast   = h.date < today;
                                        const isToday  = h.date === today;
                                        const daysLeft = getDaysLeft(h.date);

                                        return (
                                            <tr
                                                key={h.id}
                                                style={{
                                                    borderBottom: '1px solid var(--border)',
                                                    background: isToday ? 'rgba(201,168,76,0.06)' : 'transparent',
                                                    opacity: isPast ? 0.6 : 1,
                                                    transition: 'background .15s',
                                                }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                                                onMouseLeave={e => e.currentTarget.style.background = isToday ? 'rgba(201,168,76,0.06)' : 'transparent'}
                                            >
                                                {/* Date */}
                                                <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                            <span style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 13, fontWeight: 600,
                                color: isToday ? 'var(--gold)' : isPast ? 'var(--text3)' : 'var(--text)',
                            }}>
                              {new Date(h.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                                                </td>

                                                {/* Day */}
                                                <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                            <span style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 500 }}>
                              {new Date(h.date).toLocaleDateString('en-IN', { weekday: 'long' })}
                            </span>
                                                </td>

                                                {/* Name */}
                                                <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                            <span style={{ fontWeight: 700, color: isToday ? 'var(--gold)' : 'var(--text)' }}>
                              {isToday && '🎉 '}{h.name}
                            </span>
                                                </td>

                                                {/* Description */}
                                                <td style={{ padding: '14px 16px', color: 'var(--text2)', fontSize: 13 }}>
                                                    {h.description || '—'}
                                                </td>

                                                {/* Days Left */}
                                                <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                padding: '4px 12px', borderRadius: 99,
                                fontSize: 12, fontWeight: 700,
                                background: daysLeft.color + '18',
                                color: daysLeft.color,
                                border: `1px solid ${daysLeft.color}33`,
                            }}>
                              <span style={{
                                  width: 6, height: 6, borderRadius: '50%',
                                  background: daysLeft.color,
                                  display: 'inline-block',
                                  boxShadow: isToday ? `0 0 6px ${daysLeft.color}` : 'none',
                              }}/>
                                {daysLeft.label}
                            </span>
                                                </td>

                                                {/* Delete */}
                                                {canEdit && (
                                                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                                                        <button
                                                            onClick={() => del(h.id)}
                                                            style={{
                                                                padding: '6px 10px', borderRadius: 6, cursor: 'pointer',
                                                                background: 'rgba(244,69,90,0.1)',
                                                                border: '1px solid rgba(244,69,90,0.25)',
                                                                color: 'var(--red)',
                                                                display: 'inline-flex', alignItems: 'center',
                                                            }}
                                                        >
                                                            <Trash2 size={13}/>
                                                        </button>
                                                    </td>
                                                )}
                                            </tr>
                                        );
                                    })}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </div>
                );
            })}

            {holidays.length === 0 && (
                <div style={{ textAlign: 'center', padding: 60, color: 'var(--text3)' }}>
                    <CalendarCheck size={48} style={{ marginBottom: 12, opacity: 0.3 }}/>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>No Holidays Added</div>
                    <div style={{ fontSize: 13 }}>Add holidays to see them here</div>
                </div>
            )}

            {/* Add Modal */}
            <Modal open={modal} onClose={() => setModal(false)} title="Add Holiday" width={440}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <Input
                        label="Holiday Name *"
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        placeholder="e.g. Diwali"
                    />
                    <Input
                        label="Date *"
                        type="date"
                        value={form.date}
                        onChange={e => setForm({...form, date: e.target.value})}
                    />
                    <Select
                        label="Type"
                        value={form.type}
                        onChange={e => setForm({...form, type: e.target.value})}
                    >
                        <option value="NATIONAL">National</option>
                        <option value="REGIONAL">Regional</option>
                        <option value="OPTIONAL">Optional</option>
                    </Select>
                    <Input
                        label="Description"
                        value={form.description}
                        onChange={e => setForm({...form, description: e.target.value})}
                        placeholder="Brief description"
                    />
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 24, justifyContent: 'flex-end' }}>
                    <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
                    <Btn variant="primary" onClick={save}>Add Holiday</Btn>
                </div>
            </Modal>
        </div>
    );
}