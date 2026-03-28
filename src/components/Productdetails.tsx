import React, { useState, useCallback, useRef, ChangeEvent } from 'react';

interface ProductItem {
    id: number;
    name: string;
    hsac: string;
    quantity: string;
    rate: string;
    gst: string;
    amount: string;
    itemDiscount: string;
    itemDiscountType: '%' | '₹';
}

interface ColumnDef {
    id: string;
    label: string;
    type: 'TEXT' | 'NUMBER';
    visible: boolean;
}

interface UploadedImage {
    id: number;
    url: string;
    name: string;
}

interface AdditionalCharge {
    id: number;
    label: string;
    value: string;
    type: '%' | '₹';
}

const SquarePlusIcon = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="0.5" y="0.5" width="13" height="13" rx="1.5" stroke="#c0392b" strokeWidth="1.2" fill="none" />
        <line x1="7" y1="3.5" x2="7" y2="10.5" stroke="#c0392b" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="3.5" y1="7" x2="10.5" y2="7" stroke="#c0392b" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
);

const ChevronRight = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
    </svg>
);

const ChevronLeft = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

const CloseIcon = ({ color = '#555' }: { color?: string }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);

const EyeIcon = ({ visible }: { visible: boolean }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={visible ? '#555' : '#ccc'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
        {!visible && <line x1="3" y1="3" x2="21" y2="21" stroke="#ccc" strokeWidth="2" />}
    </svg>
);

const DragHandle = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="6" r="1.2" fill="#bbb" />
        <circle cx="15" cy="6" r="1.2" fill="#bbb" />
        <circle cx="9" cy="12" r="1.2" fill="#bbb" />
        <circle cx="15" cy="12" r="1.2" fill="#bbb" />
        <circle cx="9" cy="18" r="1.2" fill="#bbb" />
        <circle cx="15" cy="18" r="1.2" fill="#bbb" />
    </svg>
);

const CopyIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
);

const TrashIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6M14 11v6" />
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
);

const ArrowUpIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
    </svg>
);

const TagIcon = () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
);

const SettingsDialog: React.FC<{ onClose: () => void; onEditColumns: () => void }> = ({ onClose, onEditColumns }) => {
    const items = [
        { label: 'Configure GST' },
        { label: 'Currency' },
        { label: 'Number and Currency Format' },
        { label: 'Edit Columns/Formulas', onClick: onEditColumns },
    ];
    return (
        <div style={overlayStyle}>
            <div style={{ ...dialogBox, width: 480 }}>
                <div style={dialogHeader}>
                    <span style={{ fontWeight: '700', fontSize: '16px', color: '#222' }}>Settings</span>
                    <button onClick={onClose} style={iconBtnStyle}><CloseIcon /></button>
                </div>
                <div style={{ padding: '8px 0' }}>
                    {items.map((item, i) => (
                        <div key={i} onClick={item.onClick}
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: i < items.length - 1 ? '1px solid #eee' : 'none', cursor: item.onClick ? 'pointer' : 'default', backgroundColor: i === items.length - 1 ? '#f5f5f5' : '#fff', transition: 'background 0.1s' }}
                            onMouseEnter={e => { if (item.onClick) (e.currentTarget as HTMLDivElement).style.backgroundColor = '#f0f0f0'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.backgroundColor = i === items.length - 1 ? '#f5f5f5' : '#fff'; }}
                        >
                            <span style={{ fontSize: '14px', color: '#333' }}>{item.label}</span>
                            <ChevronRight />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const CustomizeColumnsDialog: React.FC<{ columns: ColumnDef[]; onClose: () => void; onBack: () => void; onChange: (cols: ColumnDef[]) => void }> = ({ columns, onClose, onBack, onChange }) => {
    const [cols, setCols] = useState<ColumnDef[]>(columns);
    const dragIdx = useRef<number | null>(null);
    const dragOverIdx = useRef<number | null>(null);

    const toggleVisible = (id: string) => {
        const next = cols.map(c => c.id === id ? { ...c, visible: !c.visible } : c);
        setCols(next); onChange(next);
    };
    const addColumn = () => {
        const next = [...cols, { id: `col_${Date.now()}`, label: 'New Column', type: 'TEXT' as const, visible: true }];
        setCols(next); onChange(next);
    };
    const changeType = (id: string, type: 'TEXT' | 'NUMBER') => {
        const next = cols.map(c => c.id === id ? { ...c, type } : c);
        setCols(next); onChange(next);
    };
    const onDragStart = (i: number) => { dragIdx.current = i; };
    const onDragEnter = (i: number) => { dragOverIdx.current = i; };
    const onDragEnd = () => {
        if (dragIdx.current === null || dragOverIdx.current === null) return;
        const next = [...cols];
        const [moved] = next.splice(dragIdx.current, 1);
        next.splice(dragOverIdx.current, 0, moved);
        dragIdx.current = null; dragOverIdx.current = null;
        setCols(next); onChange(next);
    };

    return (
        <div style={overlayStyle}>
            <div style={{ ...dialogBox, width: 560, maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
                <div style={dialogHeader}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button onClick={onBack} style={iconBtnStyle}><ChevronLeft /></button>
                        <span style={{ fontWeight: '700', fontSize: '15px', color: '#222' }}>Customize Columns &amp; Formulas</span>
                    </div>
                    <button onClick={onClose} style={iconBtnStyle}><CloseIcon /></button>
                </div>
                <div style={{ padding: '16px 20px', flex: 1, overflowY: 'auto' }}>
                    <p style={{ fontSize: '13px', color: '#555', marginBottom: '16px', lineHeight: 1.5 }}>
                        Manage columns for your product items table. Drag to reorder, hide/show columns, and add custom fields.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                        <button onClick={addColumn} style={{ backgroundColor: '#c0392b', color: '#fff', border: 'none', borderRadius: '4px', padding: '8px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '16px', lineHeight: 1 }}>+</span> Add New Column
                        </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr 160px 48px', gap: '8px', padding: '8px 0', borderBottom: '1px solid #e0e0e0' }}>
                        <span /><span style={colHeaderStyle}>COLUMN NAME</span><span style={colHeaderStyle}>TYPE</span><span style={colHeaderStyle}>ACTIONS</span>
                    </div>
                    {cols.map((col, i) => (
                        <div key={col.id} draggable onDragStart={() => onDragStart(i)} onDragEnter={() => onDragEnter(i)} onDragEnd={onDragEnd} onDragOver={e => e.preventDefault()}
                            style={{ display: 'grid', gridTemplateColumns: '32px 1fr 160px 48px', gap: '8px', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f0f0f0', cursor: 'grab' }}>
                            <span style={{ display: 'flex', alignItems: 'center' }}><DragHandle /></span>
                            <span style={{ fontSize: '14px', color: '#333' }}>{col.label}</span>
                            <div style={{ position: 'relative' }}>
                                <select value={col.type} onChange={e => changeType(col.id, e.target.value as 'TEXT' | 'NUMBER')}
                                    style={{ width: '100%', height: '32px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '12px', color: '#777', padding: '0 8px', appearance: 'none', backgroundColor: '#fff', cursor: 'pointer', outline: 'none' }}>
                                    <option value="TEXT">TEXT</option>
                                    <option value="NUMBER">NUMBER</option>
                                </select>
                                <span style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#aaa', fontSize: '10px' }}>▼</span>
                            </div>
                            <button onClick={() => toggleVisible(col.id)} style={{ ...iconBtnStyle, margin: 'auto' }} title={col.visible ? 'Hide' : 'Show'}>
                                <EyeIcon visible={col.visible} />
                            </button>
                        </div>
                    ))}
                </div>
                <div style={{ padding: '12px 20px', borderTop: '1px solid #eee', display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={onClose} style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '8px 24px', fontSize: '14px', backgroundColor: '#fff', cursor: 'pointer', color: '#333' }}>Close</button>
                </div>
            </div>
        </div>
    );
};

const DescriptionBox: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const exec = (cmd: string, value?: string) => { document.execCommand(cmd, false, value); editorRef.current?.focus(); };

    return (
        <div style={{ border: '1px solid #ddd', borderRadius: '4px', marginTop: '10px', overflow: 'hidden', backgroundColor: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', padding: '6px 10px', borderBottom: '1px solid #ddd', flexWrap: 'wrap' as const, backgroundColor: '#fafafa' }}>
                <select onChange={e => exec('formatBlock', e.target.value)}
                    style={{ border: '1px solid #ddd', borderRadius: '3px', padding: '2px 4px', fontSize: '12px', color: '#555', height: '26px', cursor: 'pointer', marginRight: '4px' }}>
                    <option value="p">Normal</option>
                    <option value="h1">H1</option>
                    <option value="h2">H2</option>
                    <option value="h3">H3</option>
                </select>
                {[
                    { title: 'Bold', label: <b style={{ fontSize: '13px', fontFamily: 'serif' }}>B</b>, cmd: 'bold' },
                    { title: 'Italic', label: <i style={{ fontSize: '13px', fontFamily: 'serif' }}>I</i>, cmd: 'italic' },
                    { title: 'Underline', label: <u style={{ fontSize: '13px' }}>U</u>, cmd: 'underline' },
                    { title: 'Strikethrough', label: <s style={{ fontSize: '13px' }}>S</s>, cmd: 'strikeThrough' },
                ].map((btn, i) => (
                    <button key={i} title={btn.title} onMouseDown={e => { e.preventDefault(); exec(btn.cmd); }} style={toolbarBtnStyle}>{btn.label}</button>
                ))}
                <span style={{ width: '1px', height: '18px', backgroundColor: '#ddd', margin: '0 4px' }} />
                <button title="Ordered List" onMouseDown={e => { e.preventDefault(); exec('insertOrderedList'); }} style={toolbarBtnStyle}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round"><line x1="10" y1="6" x2="21" y2="6" /><line x1="10" y1="12" x2="21" y2="12" /><line x1="10" y1="18" x2="21" y2="18" /><text x="2" y="8" fontSize="6" fill="#444" stroke="none">1.</text><text x="2" y="14" fontSize="6" fill="#444" stroke="none">2.</text><text x="2" y="20" fontSize="6" fill="#444" stroke="none">3.</text></svg>
                </button>
                <button title="Unordered List" onMouseDown={e => { e.preventDefault(); exec('insertUnorderedList'); }} style={toolbarBtnStyle}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round"><line x1="9" y1="6" x2="21" y2="6" /><line x1="9" y1="12" x2="21" y2="12" /><line x1="9" y1="18" x2="21" y2="18" /><circle cx="4" cy="6" r="1.5" fill="#444" stroke="none" /><circle cx="4" cy="12" r="1.5" fill="#444" stroke="none" /><circle cx="4" cy="18" r="1.5" fill="#444" stroke="none" /></svg>
                </button>
                <span style={{ width: '1px', height: '18px', backgroundColor: '#ddd', margin: '0 4px' }} />
                <button title="Insert Link" onMouseDown={e => { e.preventDefault(); const url = window.prompt('Enter URL:'); if (url) exec('createLink', url); }} style={toolbarBtnStyle}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
                </button>
                <button title="Clear Formatting" onMouseDown={e => { e.preventDefault(); exec('removeFormat'); }} style={toolbarBtnStyle}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round"><line x1="4" y1="7" x2="20" y2="7" /><line x1="10" y1="7" x2="10" y2="21" /><line x1="18" y1="14" x2="22" y2="18" /><line x1="22" y1="14" x2="18" y2="18" /></svg>
                </button>
                <button onClick={onClose} style={{ ...iconBtnStyle, marginLeft: 'auto' }} title="Close">
                    <CloseIcon color="#c0392b" />
                </button>
            </div>
            <div ref={editorRef} contentEditable suppressContentEditableWarning
                style={{ minHeight: '160px', padding: '12px 16px', fontSize: '14px', color: '#333', outline: 'none', lineHeight: 1.6 }}
                data-placeholder="Type description here..."
            />
        </div>
    );
};

const overlayStyle: React.CSSProperties = {
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.35)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
};
const dialogBox: React.CSSProperties = {
    backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 8px 32px rgba(0,0,0,0.18)', overflow: 'hidden',
};
const dialogHeader: React.CSSProperties = {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid #eee',
};
const iconBtnStyle: React.CSSProperties = {
    border: 'none', background: 'none', cursor: 'pointer', padding: '4px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px',
};
const toolbarBtnStyle: React.CSSProperties = {
    border: 'none', background: 'none', cursor: 'pointer', padding: '4px 6px',
    borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333',
};
const colHeaderStyle: React.CSSProperties = {
    fontSize: '11px', fontWeight: '700', color: '#555', letterSpacing: '0.5px',
};

const defaultColumns: ColumnDef[] = [
    { id: 'sno', label: 'S.No', type: 'TEXT', visible: true },
    { id: 'name', label: 'Item Name', type: 'TEXT', visible: true },
    { id: 'rate', label: 'Rate/Unit', type: 'NUMBER', visible: true },
    { id: 'hsac', label: 'HSN/SAC', type: 'TEXT', visible: true },
    { id: 'gst', label: 'GST Rate (%)', type: 'NUMBER', visible: true },
    { id: 'quantity', label: 'Quantity', type: 'NUMBER', visible: true },
];

const CalcRow: React.FC<{
    label: string;
    value: string;
    isTotal?: boolean;
    isInput?: boolean;
    inputVal?: string;
    inputType?: '%' | '₹';
    onInputChange?: (v: string) => void;
    onTypeChange?: (t: '%' | '₹') => void;
}> = ({ label, value, isTotal, isInput, inputVal, inputType, onInputChange, onTypeChange }) => (
    <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: isTotal ? '12px 16px' : '9px 16px',
        borderTop: isTotal ? '1px solid #ddd' : 'none',
        backgroundColor: isTotal ? '#fafafa' : 'transparent',
    }}>
        <span style={{ fontSize: '14px', color: isTotal ? '#111' : '#444', fontWeight: isTotal ? '700' : '400' }}>
            {label}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isInput && (
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden', height: '32px' }}>
                    <input
                        type="number"
                        value={inputVal}
                        onChange={e => onInputChange?.(e.target.value)}
                        style={{ width: '60px', height: '100%', border: 'none', outline: 'none', textAlign: 'right', padding: '0 6px', fontSize: '13px', color: '#333' }}
                        placeholder="0"
                    />
                    <div style={{ display: 'flex', alignItems: 'center', borderLeft: '1px solid #ddd', height: '100%' }}>
                        <span style={{ padding: '0 6px', fontSize: '13px', color: '#555' }}>{inputType}</span>
                        <div style={{ position: 'relative' }}>
                            <select
                                value={inputType}
                                onChange={e => onTypeChange?.(e.target.value as '%' | '₹')}
                                style={{ appearance: 'none', border: 'none', outline: 'none', background: 'transparent', padding: '0 16px 0 2px', fontSize: '12px', color: '#555', cursor: 'pointer', height: '32px' }}
                            >
                                <option value="₹">₹</option>
                                <option value="%">%</option>
                            </select>
                            <span style={{ position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '9px', color: '#888' }}>▼</span>
                        </div>
                    </div>
                </div>
            )}
            <span style={{ fontSize: '14px', color: isTotal ? '#111' : '#444', fontWeight: isTotal ? '700' : '400', minWidth: '80px', textAlign: 'right' }}>
                {value}
            </span>
        </div>
    </div>
);

const Productdetails: React.FC = () => {
    const [products, setProducts] = useState<ProductItem[]>([
        { id: 1, name: 'NGS machines', hsac: 'SAN789', quantity: '10', rate: '45', gst: '18', amount: '450.00', itemDiscount: '', itemDiscountType: '%' }
    ]);
    const [columns, setColumns] = useState<ColumnDef[]>(defaultColumns);
    const [dialog, setDialog] = useState<null | 'settings' | 'customize'>(null);
    const [showDescription, setShowDescription] = useState(false);
    const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
    const [showItemDiscount, setShowItemDiscount] = useState(false);
    const [discountVal, setDiscountVal] = useState('0');
    const [discountType, setDiscountType] = useState<'%' | '₹'>('₹');
    const [extraChargesVal, setExtraChargesVal] = useState('0');
    const [extraChargesType, setExtraChargesType] = useState<'%' | '₹'>('₹');
    const [additionalCharges, setAdditionalCharges] = useState<AdditionalCharge[]>([]);
    const fileRef = useRef<HTMLInputElement>(null);
    const [signatureUrl, setSignatureUrl] = useState<string | null>(null);
    const signatureRef = useRef<HTMLInputElement>(null);
    const [showTerms, setShowTerms] = useState(false);
    const [terms, setTerms] = useState<string[]>(['Payment due within 30 days.']);
    const [newTerm, setNewTerm] = useState('');
    const [showNotes, setShowNotes] = useState(false);
    const [notesText, setNotesText] = useState('');
    const [contactName, setContactName] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [contactMobile, setContactMobile] = useState('');

    const calculateAmount = useCallback((qty: string, rate: string, gst: string): string => {
        const q = parseFloat(qty) || 0;
        const r = parseFloat(rate) || 0;
        const g = parseFloat(gst) || 0;
        const subtotal = q * r;
        const total = subtotal * (1 + g / 100);
        return isNaN(total) ? '' : total.toFixed(2);
    }, []);

    const subTotal = products.reduce((acc, p) => {
        const qty = parseFloat(p.quantity) || 0;
        const rate = parseFloat(p.rate) || 0;
        return acc + qty * rate;
    }, 0);

    const totalGST = products.reduce((acc, p) => {
        const qty = parseFloat(p.quantity) || 0;
        const rate = parseFloat(p.rate) || 0;
        const gst = parseFloat(p.gst) || 0;
        return acc + qty * rate * (gst / 100);
    }, 0);

    const cgst = totalGST / 2;
    const sgst = totalGST / 2;

    const itemDiscountTotal = showItemDiscount
        ? products.reduce((acc, p) => {
            const amt = parseFloat(p.amount) || 0;
            const d = parseFloat(p.itemDiscount) || 0;
            if (p.itemDiscountType === '%') return acc + (amt * d / 100);
            return acc + d;
        }, 0)
        : 0;

    const discountAmount = (() => {
        const d = parseFloat(discountVal) || 0;
        if (discountType === '%') return subTotal * d / 100;
        return d;
    })();

    const extraChargesAmount = (() => {
        const e = parseFloat(extraChargesVal) || 0;
        if (extraChargesType === '%') return subTotal * e / 100;
        return e;
    })();

    const additionalTotal = additionalCharges.reduce((acc, c) => {
        const v = parseFloat(c.value) || 0;
        if (c.type === '%') return acc + subTotal * v / 100;
        return acc + v;
    }, 0);

    const taxableAmount = subTotal - itemDiscountTotal - discountAmount;

    const totalAmount = taxableAmount + totalGST + extraChargesAmount + additionalTotal;

    const fmt = (n: number) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const addProduct = () => {
        setProducts(prev => [...prev, { id: Date.now(), name: '', hsac: '', quantity: '', rate: '', gst: '', amount: '', itemDiscount: '', itemDiscountType: '%' }]);
    };

    const copyProduct = (id: number) => {
        const product = products.find(p => p.id === id);
        if (product) setProducts(prev => [...prev, { ...product, id: Date.now() }]);
    };

    const deleteProduct = (id: number) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const moveUp = (index: number) => {
        if (index === 0) return;
        setProducts(prev => {
            const next = [...prev];
            [next[index - 1], next[index]] = [next[index], next[index - 1]];
            return next;
        });
    };

    const updateField = (id: number, field: keyof ProductItem, value: string) => {
        setProducts(prev => {
            const next = prev.map(p => p.id === id ? { ...p, [field]: value } : p);
            const idx = next.findIndex(p => p.id === id);
            if (idx !== -1 && ['quantity', 'rate', 'gst'].includes(field)) {
                next[idx].amount = calculateAmount(next[idx].quantity, next[idx].rate, next[idx].gst);
            }
            return next;
        });
    };

    const handleImageFiles = (files: FileList | null) => {
        if (!files) return;
        const newImgs: UploadedImage[] = Array.from(files).map(file => ({
            id: Date.now() + Math.random(),
            url: URL.createObjectURL(file),
            name: file.name,
        }));
        setUploadedImages(prev => [...prev, ...newImgs]);
    };

    const removeImage = (id: number) => {
        setUploadedImages(prev => prev.filter(img => img.id !== id));
    };

    const addAdditionalCharge = () => {
        setAdditionalCharges(prev => [...prev, { id: Date.now(), label: 'Extra Charges', value: '0', type: '₹' }]);
    };

    const moreThanTwo = products.length > 2;

    const gridCols = showItemDiscount
        ? '40px 2fr 1fr 1fr 1fr 1fr 1fr 120px 1fr auto'
        : '40px 2fr 1fr 1fr 1fr 1fr 1fr auto';

    return (
        <>
            <style>{`
        .product-input {
          height: 28px; border: none; border-bottom: 1.5px solid #bbb;
          background: transparent; font-size: 14px; color: #222;
          padding: 2px 0; outline: none; width: 100%;
          transition: border-bottom-color 0.15s;
        }
        .product-input:hover, .product-input:focus { border-bottom-color: #1a73e8; }
        .srno-cell { font-size:14px; color:#333; border-bottom:1.5px solid #bbb; height:28px; display:flex; align-items:center; }
        .amount-cell { font-size:14px; color:#333; border-bottom:1.5px solid #bbb; height:28px; display:flex; align-items:center; justify-content:flex-end; }
        .toolbar-btn:hover { background-color: #f0f0f0; }
        .action-icon-btn { border:none; background:none; cursor:pointer; padding:3px; display:flex; align-items:center; justify-content:center; border-radius:3px; }
        .action-icon-btn:hover { background-color: #f5f5f5; }
        .calc-link { color:#c0392b; font-size:13px; font-weight:600; cursor:pointer; text-decoration:underline; background:none; border:none; padding:0; display:flex; align-items:center; gap:4px; }
        .calc-link:hover { opacity:0.8; }
        .add-charge-input { border:none; border-bottom:1px solid #bbb; outline:none; font-size:13px; color:#444; background:transparent; width:120px; padding:2px 0; }
        .add-charge-input:focus { border-bottom-color:#1a73e8; }
      `}</style>

            <div style={{ padding: '16px', backgroundColor: '#fff', fontFamily: 'sans-serif' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontWeight: '700', color: '#c0392b', fontSize: '15px' }}>Product Items</span>
                    <span onClick={() => setDialog('settings')} style={{ fontWeight: '600', color: '#c0392b', fontSize: '14px', cursor: 'pointer' }}>
                        Manage Fields
                    </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '12px', alignItems: 'center', width: '100%' }}>
                    <span style={headerCell}>S.NO</span>
                    <span style={headerCell}>ITEM NAME</span>
                    <span style={headerCell}>HSN/SAC</span>
                    <span style={headerCell}>QUANTITY</span>
                    <span style={headerCell}>RATE/UNIT</span>
                    <span style={headerCell}>GST RATE (%)</span>
                    <span style={headerCell}>AMOUNT</span>
                    {showItemDiscount && <span style={headerCell}>DISCOUNT</span>}
                    <span style={headerCell}>ACTIONS</span>
                </div>
                <div style={{ borderBottom: '1px solid #ccc', marginBottom: '4px' }} />

                {products.map((product, index) => (
                    <div key={product.id} style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '12px', alignItems: 'center', width: '100%', paddingTop: '6px', paddingBottom: '6px' }}>
                        <span className="srno-cell">{index + 1}</span>
                        <input type="text" placeholder="Item Name" value={product.name} onChange={e => updateField(product.id, 'name', e.target.value)} className="product-input" />
                        <input type="text" placeholder="HSN/SAC" value={product.hsac} onChange={e => updateField(product.id, 'hsac', e.target.value)} className="product-input" />
                        <input type="number" placeholder="0" value={product.quantity} onChange={e => updateField(product.id, 'quantity', e.target.value)} className="product-input" />
                        <input type="number" placeholder="0" value={product.rate} onChange={e => updateField(product.id, 'rate', e.target.value)} className="product-input" />
                        <input type="number" placeholder="0" value={product.gst} onChange={e => updateField(product.id, 'gst', e.target.value)} className="product-input" />
                        <span className="amount-cell">{product.amount || ''}</span>

                        {showItemDiscount && (
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden', height: '28px' }}>
                                <input
                                    type="number"
                                    placeholder="0"
                                    value={product.itemDiscount}
                                    onChange={e => updateField(product.id, 'itemDiscount', e.target.value)}
                                    style={{ flex: 1, border: 'none', outline: 'none', padding: '0 4px', fontSize: '13px', color: '#333', minWidth: 0 }}
                                />
                                <div style={{ position: 'relative', borderLeft: '1px solid #ddd', display: 'flex', alignItems: 'center' }}>
                                    <select
                                        value={product.itemDiscountType}
                                        onChange={e => updateField(product.id, 'itemDiscountType', e.target.value)}
                                        style={{ appearance: 'none', border: 'none', outline: 'none', background: 'transparent', padding: '0 18px 0 6px', fontSize: '12px', color: '#555', cursor: 'pointer', height: '28px' }}
                                    >
                                        <option value="₹">₹</option>
                                        <option value="%">%</option>
                                    </select>
                                    <span style={{ position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '9px', color: '#888' }}>▼</span>
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {moreThanTwo && (
                                <button onClick={() => moveUp(index)} title="Move up" className="action-icon-btn" disabled={index === 0} style={{ opacity: index === 0 ? 0.3 : 1 }}>
                                    <ArrowUpIcon />
                                </button>
                            )}
                            <button onClick={() => copyProduct(product.id)} title="Copy row" className="action-icon-btn">
                                <CopyIcon />
                            </button>
                            {moreThanTwo && (
                                <button onClick={() => deleteProduct(product.id)} title="Delete row" className="action-icon-btn">
                                    <TrashIcon />
                                </button>
                            )}
                            <button onClick={addProduct} title="Add row" className="action-icon-btn"
                                style={{ color: '#c0392b', fontSize: '18px', fontWeight: '400', lineHeight: 1 }}>
                                +
                            </button>
                        </div>
                    </div>
                ))}

                <div style={{ borderBottom: '1px solid #ddd', marginTop: '4px' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', paddingTop: '10px' }}>
                    <span onClick={() => setShowDescription(v => !v)}
                        style={{ color: '#c0392b', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <SquarePlusIcon /> Add Description
                    </span>
                    <span onClick={() => fileRef.current?.click()}
                        style={{ color: '#c0392b', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <SquarePlusIcon /> Add Image
                    </span>
                    <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={e => handleImageFiles(e.target.files)} />
                </div>

                {showDescription && <DescriptionBox onClose={() => setShowDescription(false)} />}

                {uploadedImages.length > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '10px' }}>
                        {uploadedImages.map(img => (
                            <div key={img.id} style={{ position: 'relative', width: '40px', height: '40px', borderRadius: '4px', overflow: 'visible', flexShrink: 0 }}>
                                <img src={img.url} alt={img.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ddd', display: 'block' }} />
                                <button onClick={() => removeImage(img.id)}
                                    style={{ position: 'absolute', top: '-5px', right: '-5px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#c0392b', border: '1.5px solid #fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, zIndex: 1 }}>
                                    <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                                        <line x1="2" y1="2" x2="8" y2="8" /><line x1="8" y1="2" x2="2" y2="8" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ width: '380px', border: '1px solid #e0e0e0', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#fff' }}>

                        <CalcRow label="Amount" value={fmt(subTotal)} />
                        <CalcRow label="CGST" value={fmt(cgst)} />
                        <CalcRow label="SGST" value={fmt(sgst)} />

                        {showItemDiscount && itemDiscountTotal > 0 && (
                            <CalcRow label="Item Discount" value={`-${fmt(itemDiscountTotal)}`} />
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px' }}>
                            <span style={{ fontSize: '13px', color: '#333', fontWeight: 500 }}>Discounts</span>
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #dcdcdc', borderRadius: '4px', overflow: 'hidden', height: '30px' }}>
                                <input
                                    type="number"
                                    value={discountVal}
                                    onChange={e => setDiscountVal(e.target.value)}
                                    placeholder="0"
                                    style={{ width: '55px', height: '100%', border: 'none', outline: 'none', textAlign: 'center', fontSize: '13px', color: '#333', background: 'transparent' }}
                                />
                                <div style={{ width: '1px', height: '100%', background: '#e0e0e0' }} />
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', padding: '0 16px 0 6px' }}>
                                    <select
                                        value={discountType}
                                        onChange={e => setDiscountType(e.target.value as '%' | '₹')}
                                        style={{ appearance: 'none', border: 'none', outline: 'none', background: 'transparent', fontSize: '13px', cursor: 'pointer' }}
                                    >
                                        <option value="₹">₹</option>
                                        <option value="%">%</option>
                                    </select>
                                    <span style={{ position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', fontSize: '9px', color: '#777' }}>▼</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px' }}>
                            <span style={{ fontSize: '13px', color: '#333', fontWeight: 500 }}>Extra Charges</span>
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #dcdcdc', borderRadius: '4px', overflow: 'hidden', height: '30px' }}>
                                <input
                                    type="number"
                                    value={extraChargesVal}
                                    onChange={e => setExtraChargesVal(e.target.value)}
                                    placeholder="0"
                                    style={{ width: '55px', height: '100%', border: 'none', outline: 'none', textAlign: 'center', fontSize: '13px', color: '#333', background: 'transparent' }}
                                />
                                <div style={{ width: '1px', height: '100%', background: '#e0e0e0' }} />
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', padding: '0 16px 0 6px' }}>
                                    <select
                                        value={extraChargesType}
                                        onChange={e => setExtraChargesType(e.target.value as '%' | '₹')}
                                        style={{ appearance: 'none', border: 'none', outline: 'none', background: 'transparent', fontSize: '13px', cursor: 'pointer' }}
                                    >
                                        <option value="₹">₹</option>
                                        <option value="%">%</option>
                                    </select>
                                    <span style={{ position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', fontSize: '9px', color: '#777' }}>▼</span>
                                </div>
                            </div>
                        </div>

                        {additionalCharges.map((charge) => (
                            <div key={charge.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 16px' }}>
                                <input
                                    value={charge.label}
                                    onChange={e => setAdditionalCharges(prev => prev.map(c => c.id === charge.id ? { ...c, label: e.target.value } : c))}
                                    placeholder="Extra Charges"
                                    style={{ width: '140px', border: 'none', borderBottom: '1.5px solid #bbb', outline: 'none', fontSize: '13px', color: '#333', background: 'transparent', padding: '2px 0' }}
                                />
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden', height: '32px' }}>
                                        <input
                                            type="number"
                                            value={charge.value}
                                            onChange={e => setAdditionalCharges(prev => prev.map(c => c.id === charge.id ? { ...c, value: e.target.value } : c))}
                                            style={{ width: '60px', height: '100%', border: 'none', outline: 'none', textAlign: 'right', padding: '0 6px', fontSize: '13px', color: '#333' }}
                                            placeholder="0"
                                        />
                                        <div style={{ display: 'flex', alignItems: 'center', borderLeft: '1px solid #ddd', height: '100%' }}>
                                            <span style={{ padding: '0 6px', fontSize: '13px', color: '#555' }}>{charge.type}</span>
                                            <div style={{ position: 'relative' }}>
                                                <select
                                                    value={charge.type}
                                                    onChange={e => setAdditionalCharges(prev => prev.map(c => c.id === charge.id ? { ...c, type: e.target.value as '%' | '₹' } : c))}
                                                    style={{ appearance: 'none', border: 'none', outline: 'none', background: 'transparent', padding: '0 16px 0 2px', fontSize: '12px', color: '#555', cursor: 'pointer', height: '32px' }}
                                                >
                                                    <option value="₹">₹</option>
                                                    <option value="%">%</option>
                                                </select>
                                                <span style={{ position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '9px', color: '#888' }}>▼</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setAdditionalCharges(prev => prev.filter(c => c.id !== charge.id))} style={{ ...iconBtnStyle, color: '#999' }}>
                                        <CloseIcon color="#aaa" />
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div style={{ padding: '8px 16px 10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <button className="calc-link" onClick={() => setShowItemDiscount(v => !v)}>
                                <TagIcon />
                                {showItemDiscount ? 'Remove Item Wise Discount' : 'Give Item Wise Discount'}
                            </button>
                            <button className="calc-link" onClick={addAdditionalCharge}>
                                + Add Additional Charges
                            </button>
                        </div>


                        <CalcRow label="Total Amount (INR)" value={fmt(totalAmount)} isTotal />
                    </div>
                </div>

                <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ width: '380px' }}>
                        {!signatureUrl ? (
                            <button
                                onClick={() => signatureRef.current?.click()}
                                style={{
                                    width: '100%', padding: '10px 0', border: '2px dashed #e0e0e0',
                                    borderRadius: '6px', background: '#fafafa', cursor: 'pointer',
                                    fontSize: '13px', fontWeight: '600', color: '#c0392b',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                                }}
                            >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="17 8 12 3 7 8" />
                                    <line x1="12" y1="3" x2="12" y2="15" />
                                </svg>
                                Add Signature
                            </button>
                        ) : (
                            <div style={{ border: '1px solid #e0e0e0', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#fff' }}>
                                <div style={{ padding: '10px 16px', borderBottom: '1px solid #eee', textAlign: 'center' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#333' }}>Signature</span>
                                </div>
                                <div style={{ padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '120px', backgroundColor: '#fff' }}>
                                    <img src={signatureUrl} alt="Signature" style={{ maxHeight: '100px', maxWidth: '100%', objectFit: 'contain' }} />
                                </div>
                                <div style={{ padding: '10px 16px', borderTop: '1px solid #eee', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                    <button
                                        onClick={() => setSignatureUrl(null)}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '6px',
                                            border: '1px solid #ccc', borderRadius: '6px',
                                            padding: '6px 18px', fontSize: '13px', fontWeight: '600',
                                            color: '#333', background: '#fff', cursor: 'pointer',
                                        }}
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.2" strokeLinecap="round">
                                            <circle cx="12" cy="12" r="10" />
                                            <line x1="8" y1="12" x2="16" y2="12" />
                                        </svg>
                                        Remove
                                    </button>
                                    <button
                                        onClick={() => signatureRef.current?.click()}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '6px',
                                            border: 'none', borderRadius: '6px',
                                            padding: '6px 18px', fontSize: '13px', fontWeight: '600',
                                            color: '#fff', background: '#c0392b', cursor: 'pointer',
                                        }}
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                        Change
                                    </button>
                                </div>
                            </div>
                        )}
                        <input
                            ref={signatureRef}
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                const file = e.target.files?.[0];
                                if (file) setSignatureUrl(URL.createObjectURL(file));
                                e.target.value = '';
                            }}
                        />
                    </div>
                </div>

                <div style={{ marginTop: '28px', display: 'flex', gap: '14px', flexWrap: 'wrap' as const }}>
                    <button
                        onClick={() => setShowTerms(v => !v)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '7px',
                            border: '1.5px dashed #c0392b', borderRadius: '6px',
                            padding: '8px 16px', fontSize: '13px', fontWeight: '600',
                            color: '#c0392b', background: '#fff', cursor: 'pointer',
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="12" y1="18" x2="12" y2="12" />
                            <line x1="9" y1="15" x2="15" y2="15" />
                        </svg>
                        Add Terms &amp; Conditions
                    </button>
                    <button
                        onClick={() => setShowNotes(v => !v)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '7px',
                            border: '1.5px dashed #c0392b', borderRadius: '6px',
                            padding: '8px 16px', fontSize: '13px', fontWeight: '600',
                            color: '#c0392b', background: '#fff', cursor: 'pointer',
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                        Add Notes
                    </button>
                </div>



                {showTerms && (
                    <div style={{ marginTop: '16px', border: '1px solid #e8e8e8', borderRadius: '8px', backgroundColor: '#fff', overflow: 'hidden' }}>
                        <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0' }}>
                            <span style={{ fontSize: '15px', fontWeight: '700', color: '#1a1a1a' }}>Terms and Conditions</span>
                            <button onClick={() => setShowTerms(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '2px', display: 'flex', alignItems: 'center' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round">
                                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        <div style={{ padding: '0 0 4px 0' }}>
                            {terms.map((t, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid #f5f5f5', gap: '14px' }}>
                                    <span style={{
                                        fontSize: '13px', fontWeight: '700', color: '#c0392b',
                                        minWidth: '28px', flexShrink: 0,
                                    }}>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span style={{ flex: 1, fontSize: '14px', color: '#333' }}>{t}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                                        <button
                                            onClick={() => { if (i < terms.length - 1) setTerms(prev => { const n = [...prev]; [n[i], n[i+1]] = [n[i+1], n[i]]; return n; }); }}
                                            disabled={i === terms.length - 1}
                                            title="Move down"
                                            style={{ border: 'none', background: 'none', cursor: i === terms.length - 1 ? 'default' : 'pointer', padding: '2px', opacity: i === terms.length - 1 ? 0.25 : 1, display: 'flex', alignItems: 'center' }}
                                        >
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => { if (i > 0) setTerms(prev => { const n = [...prev]; [n[i-1], n[i]] = [n[i], n[i-1]]; return n; }); }}
                                            disabled={i === 0}
                                            title="Move up"
                                            style={{ border: 'none', background: 'none', cursor: i === 0 ? 'default' : 'pointer', padding: '2px', opacity: i === 0 ? 0.25 : 1, display: 'flex', alignItems: 'center' }}
                                        >
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => setTerms(prev => prev.filter((_, idx) => idx !== i))}
                                            title="Remove"
                                            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '2px', display: 'flex', alignItems: 'center' }}
                                        >
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round">
                                                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {newTerm !== '' && (
                                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f5f5f5', display: 'flex', alignItems: 'center', gap: '14px' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#c0392b', minWidth: '28px', flexShrink: 0 }}>
                                        {String(terms.length + 1).padStart(2, '0')}
                                    </span>
                                    <input
                                        autoFocus
                                        value={newTerm}
                                        onChange={e => setNewTerm(e.target.value)}
                                        placeholder="Type term here..."
                                        onKeyDown={e => {
                                            if (e.key === 'Enter' && newTerm.trim()) { setTerms(prev => [...prev, newTerm.trim()]); setNewTerm(''); }
                                            if (e.key === 'Escape') setNewTerm('');
                                        }}
                                        style={{ flex: 1, border: 'none', borderBottom: '1.5px solid #c0392b', outline: 'none', fontSize: '14px', color: '#333', background: 'transparent', padding: '2px 0' }}
                                    />
                                </div>
                            )}
                            <div style={{ padding: '14px 20px' }}>
                                <button
                                    onClick={() => { if (newTerm.trim()) { setTerms(prev => [...prev, newTerm.trim()]); setNewTerm(''); } else { setNewTerm(' '); setTimeout(() => setNewTerm(''), 10); } }}
                                    style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#c0392b', fontSize: '14px', fontWeight: '700', padding: 0, display: 'flex', alignItems: 'center', gap: '5px' }}
                                >
                                    <span style={{ fontSize: '18px', lineHeight: 1, fontWeight: '400' }}>+</span> Add New Term
                                </button>
                            </div>

                        </div>
                    </div>
                )}

                {showNotes && (
                    <div style={{ marginTop: '16px', border: '1px solid #e0e0e0', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#fff' }}>
                        <div style={{ padding: '12px 16px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#222' }}>Notes</span>
                            <button onClick={() => setShowNotes(false)} style={iconBtnStyle}><CloseIcon /></button>
                        </div>
                        <div style={{ padding: '12px 16px' }}>
                            <textarea
                                value={notesText}
                                onChange={e => setNotesText(e.target.value)}
                                placeholder="Add any notes here..."
                                rows={4}
                                style={{
                                    width: '100%', border: '1px solid #e0e0e0', borderRadius: '4px',
                                    outline: 'none', fontSize: '13px', color: '#333', padding: '10px',
                                    resize: 'vertical', lineHeight: 1.6, boxSizing: 'border-box' as const,
                                    fontFamily: 'sans-serif',
                                }}
                                onFocus={e => { e.target.style.borderColor = '#c0392b'; }}
                                onBlur={e => { e.target.style.borderColor = '#e0e0e0'; }}
                            />
                        </div>
                    </div>
                )}


                {/* Contact Details - always visible, below Terms & Notes buttons */}
                <div style={{ marginTop: '24px', border: '1px solid #e8e8e8', borderRadius: '8px', backgroundColor: '#fff', padding: '20px 20px 20px' }}>
                    <p style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a' }}>Contact Details</p>
                    <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#666' }}>For any enquiry, reach out via:</p>
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' as const }}>
                        {([
                            { label: 'Name', value: contactName, setter: setContactName, type: 'text' },
                            { label: 'Email', value: contactEmail, setter: setContactEmail, type: 'email' },
                            { label: 'Mobile Number', value: contactMobile, setter: setContactMobile, type: 'tel' },
                        ] as { label: string; value: string; setter: (v: string) => void; type: string }[]).map(field => (
                            <div key={field.label} style={{ flex: '1 1 180px', position: 'relative', border: '1px solid #ccc', borderRadius: '6px', padding: '10px 12px 8px' }}>
                                <span style={{
                                    position: 'absolute', top: '-9px', left: '10px',
                                    background: '#fff', padding: '0 4px',
                                    fontSize: '11px', color: '#888', fontWeight: '500',
                                }}>{field.label}</span>
                                <input
                                    type={field.type}
                                    value={field.value}
                                    onChange={e => field.setter(e.target.value)}
                                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: '14px', color: '#222', background: 'transparent', padding: 0, boxSizing: 'border-box' as const }}
                                />
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
                        <button style={{
                            border: '1px solid #333', borderRadius: '6px', background: '#fff',
                            padding: '10px 32px', fontSize: '14px', fontWeight: '500',
                            color: '#222', cursor: 'pointer',
                        }}>
                            Save &amp; Continue
                        </button>
                    </div>
                </div>

            </div>

            {dialog === 'settings' && (
                <SettingsDialog onClose={() => setDialog(null)} onEditColumns={() => setDialog('customize')} />
            )}

            {dialog === 'customize' && (
                <CustomizeColumnsDialog columns={columns} onClose={() => setDialog(null)} onBack={() => setDialog('settings')} onChange={setColumns} />
            )}
        </>
    );
};

const headerCell: React.CSSProperties = {
    fontSize: '12px', fontWeight: '700', color: '#222', letterSpacing: '0.3px', whiteSpace: 'nowrap' as const,
};

export default Productdetails;