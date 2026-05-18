import React from 'react';

/* ── Card ── */
export const Card = ({ children, style, className, glass }) => (
    <div
        className={className}
        style={{
            background: glass ? 'rgba(26,34,54,0.6)' : 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            backdropFilter: glass ? 'blur(12px)' : undefined,
            ...style,
        }}
    >
        {children}
    </div>
);

/* ── Badge ── */
export const Badge = ({ label, color = '#888', bg }) => (
    <span style={{
        display:'inline-block', padding:'3px 10px', borderRadius:99,
        fontSize:11.5, fontWeight:700, letterSpacing:'0.4px',
        background: bg || color + '22', color,
        border: `1px solid ${color}33`,
    }}>{label}</span>
);

/* ── Input ── */
export const Input = ({ label, ...props }) => (
    <div>
        {label && <label style={{ fontSize:12, color:'var(--text2)', display:'block', marginBottom:6, fontWeight:500 }}>{label}</label>}
        <input
            {...props}
            style={{
                width:'100%', padding:'10px 14px',
                background:'var(--surface2)', border:'1px solid var(--border)',
                borderRadius:'var(--radius-sm)', color:'var(--text)',
                fontSize:13.5, outline:'none', transition:'border .18s',
                ...(props.style||{}),
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e  => e.target.style.borderColor = 'var(--border)'}
        />
    </div>
);

/* ── Select ── */
export const Select = ({ label, children, ...props }) => (
    <div>
        {label && <label style={{ fontSize:12, color:'var(--text2)', display:'block', marginBottom:6, fontWeight:500 }}>{label}</label>}
        <select
            {...props}
            style={{
                width:'100%', padding:'10px 14px',
                background:'var(--surface2)', border:'1px solid var(--border)',
                borderRadius:'var(--radius-sm)', color:'var(--text)',
                fontSize:13.5, outline:'none', transition:'border .18s',
                appearance:'none', cursor:'pointer',
                ...(props.style||{}),
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e  => e.target.style.borderColor = 'var(--border)'}
        >
            {children}
        </select>
    </div>
);

/* ── Textarea ── */
export const Textarea = ({ label, ...props }) => (
    <div>
        {label && <label style={{ fontSize:12, color:'var(--text2)', display:'block', marginBottom:6, fontWeight:500 }}>{label}</label>}
        <textarea
            {...props}
            style={{
                width:'100%', padding:'10px 14px',
                background:'var(--surface2)', border:'1px solid var(--border)',
                borderRadius:'var(--radius-sm)', color:'var(--text)',
                fontSize:13.5, outline:'none', resize:'vertical', minHeight:80,
                transition:'border .18s',
                ...(props.style||{}),
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e  => e.target.style.borderColor = 'var(--border)'}
        />
    </div>
);

/* ── Button ── */
export const Btn = ({ children, variant='primary', size='md', style, ...props }) => {
    const variants = {
        primary:  { background:'linear-gradient(135deg,#c9a84c,#f0c96e)', color:'#0d1220', border:'none' },
        ghost:    { background:'var(--surface2)', color:'var(--text)', border:'1px solid var(--border)' },
        danger:   { background:'var(--red-dim)', color:'var(--red)', border:'1px solid rgba(244,69,90,0.25)' },
        teal:     { background:'var(--teal-dim)', color:'var(--teal)', border:'1px solid rgba(13,217,180,0.25)' },
        blue:     { background:'var(--blue-dim)', color:'var(--blue)', border:'1px solid rgba(77,142,240,0.25)' },
    };
    const sizes = {
        sm: { padding:'6px 12px', fontSize:12, borderRadius:8 },
        md: { padding:'9px 18px', fontSize:13.5, borderRadius:10 },
        lg: { padding:'12px 26px', fontSize:14.5, borderRadius:12 },
    };
    return (
        <button
            {...props}
            style={{
                display:'inline-flex', alignItems:'center', justifyContent:'center', gap:7,
                fontWeight:600, cursor:props.disabled?'not-allowed':'pointer',
                transition:'all .18s', whiteSpace:'nowrap',
                opacity: props.disabled ? 0.5 : 1,
                ...variants[variant],
                ...sizes[size],
                ...style,
            }}
            onMouseEnter={e => { if(!props.disabled) e.currentTarget.style.filter='brightness(1.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.filter=''; }}
        >
            {children}
        </button>
    );
};

/* ── Modal ── */
export const Modal = ({ open, onClose, title, children, width=520 }) => {
    if (!open) return null;
    return (
        <div
            onClick={onClose}
            style={{
                position:'fixed', inset:0, background:'rgba(0,0,0,0.75)',
                backdropFilter:'blur(6px)', display:'flex', alignItems:'center',
                justifyContent:'center', zIndex:500, animation:'fadeIn .2s ease',
            }}
        >
            <div
                onClick={e => e.stopPropagation()}
                style={{
                    background:'var(--surface)', border:'1px solid var(--border2)',
                    borderRadius:20, padding:32, width, maxWidth:'calc(100vw - 40px)',
                    maxHeight:'88vh', overflowY:'auto', boxShadow:'var(--shadow-lg)',
                    animation:'fadeUp .25s cubic-bezier(.16,1,.3,1)',
                }}
            >
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
                    <h2 style={{ fontSize:18, fontWeight:700 }}>{title}</h2>
                    <button onClick={onClose} style={{
                        background:'var(--surface2)', border:'1px solid var(--border)',
                        borderRadius:8, width:32, height:32, cursor:'pointer', color:'var(--text2)',
                        display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, lineHeight:1,
                    }}>×</button>
                </div>
                {children}
            </div>
        </div>
    );
};

/* ── Table ── */
export const Table = ({ columns, data, emptyText='No records found.', actions }) => (
    <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13.5 }}>
            <thead>
            <tr style={{ background:'var(--surface2)' }}>
                {columns.map(c => (
                    <th key={c.key} style={{
                        padding:'13px 16px', textAlign:'left',
                        fontSize:11, color:'var(--text3)', fontWeight:700,
                        letterSpacing:'0.9px', textTransform:'uppercase',
                        borderBottom:'1px solid var(--border)', whiteSpace:'nowrap',
                    }}>{c.label}</th>
                ))}
                {actions && <th style={{ padding:'13px 16px', textAlign:'right', fontSize:11, color:'var(--text3)', fontWeight:700, letterSpacing:'0.9px', textTransform:'uppercase', borderBottom:'1px solid var(--border)' }}>Actions</th>}
            </tr>
            </thead>
            <tbody>
            {data.length === 0 ? (
                <tr><td colSpan={columns.length + (actions?1:0)} style={{ padding:'48px 16px', textAlign:'center', color:'var(--text3)', fontSize:14 }}>
                    <div style={{ marginBottom:8, fontSize:28 }}>🗂️</div>
                    {emptyText}
                </td></tr>
            ) : data.map((row, i) => (
                <tr key={i} style={{
                    borderBottom:'1px solid var(--border)',
                    transition:'background .15s',
                }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.025)'}
                    onMouseLeave={e => e.currentTarget.style.background=''}
                >
                    {columns.map(c => (
                        <td key={c.key} style={{ padding:'14px 16px', color: c.muted ? 'var(--text2)' : 'var(--text)', whiteSpace: c.nowrap ? 'nowrap' : 'normal' }}>
                            {c.render ? c.render(row) : row[c.key] ?? '—'}
                        </td>
                    ))}
                    {actions && (
                        <td style={{ padding:'14px 16px', textAlign:'right' }}>
                            <div style={{ display:'flex', gap:8, justifyContent:'flex-end' }}>
                                {actions(row)}
                            </div>
                        </td>
                    )}
                </tr>
            ))}
            </tbody>
        </table>
    </div>
);

/* ── Page Header ── */
export const PageHeader = ({ title, subtitle, children }) => (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:28 }}>
        <div>
            <h2 style={{ fontSize:22, fontWeight:800, letterSpacing:'-0.5px' }}>{title}</h2>
            {subtitle && <p style={{ color:'var(--text2)', fontSize:13.5, marginTop:4 }}>{subtitle}</p>}
        </div>
        {children && <div style={{ display:'flex', gap:10 }}>{children}</div>}
    </div>
);

/* ── Stat Card ── */
export const StatCard = ({ label, value, icon, color, trend, delay=0 }) => (
    <div className={`fade-up fade-up-${delay}`} style={{
        background:'var(--surface)', border:'1px solid var(--border)',
        borderRadius:'var(--radius)', padding:22,
        display:'flex', alignItems:'center', gap:16, overflow:'hidden', position:'relative',
    }}>
        <div style={{
            position:'absolute', top:-20, right:-20, width:100, height:100,
            borderRadius:'50%', background: color+'0d', pointerEvents:'none',
        }}/>
        <div style={{
            width:50, height:50, borderRadius:14, flexShrink:0,
            background: color+'18', border:`1px solid ${color}33`,
            display:'flex', alignItems:'center', justifyContent:'center',
        }}>
            {React.cloneElement(icon, { size:22, color, strokeWidth:1.8 })}
        </div>
        <div>
            <div style={{ fontSize:26, fontWeight:800, letterSpacing:'-1px', lineHeight:1 }}>{value}</div>
            <div style={{ fontSize:12.5, color:'var(--text2)', marginTop:4 }}>{label}</div>
            {trend && <div style={{ fontSize:11.5, color, marginTop:3, fontWeight:600 }}>{trend}</div>}
        </div>
    </div>
);

/* ── Divider ── */
export const Divider = ({ style }) => (
    <div style={{ height:1, background:'var(--border)', ...style }} />
);

/* ── Spinner ── */
export const Spinner = () => (
    <div style={{
        width:20, height:20, border:'2px solid var(--border)',
        borderTopColor:'var(--gold)', borderRadius:'50%',
        animation:'spin .7s linear infinite', display:'inline-block',
    }}/>
);