import React, { useEffect, useState } from 'react';

const categories = ['Electronics', 'Documents', 'Keys', 'Wallet & Cards', 'Bags', 'Books', 'Clothing', 'Other'];
const initial = { itemName: '', category: '', description: '', location: '', date: '', contact: '', type: 'Lost' };

export default function ItemForm({ type, editingItem, onSubmit, onClose, saving }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  useEffect(() => setForm(editingItem ? {
    itemName: editingItem.itemName || '',
    category: editingItem.category || '',
    description: editingItem.description || '',
    location: editingItem.location || '',
    date: editingItem.date?.slice(0, 10) || '',
    contact: editingItem.contact || '',
    type: editingItem.type || type
  } : { ...initial, type }), [editingItem, type]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); if (Object.values(form).some((value) => !String(value).trim())) return setError('Please complete every field.'); if (!form.date || Number.isNaN(Date.parse(form.date))) return setError('Please select a valid date.'); if (new Date(`${form.date}T00:00:00`) > new Date()) return setError('Date cannot be in the future.'); setError(''); onSubmit(form); };
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(e) => e.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{editingItem ? 'Update report' : 'New report'}</p><h2>{editingItem ? 'Edit item details' : `Report a ${type.toLowerCase()} item`}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close">×</button></div><form onSubmit={submit}><div className="form-grid"><label>Item name<input name="itemName" value={form.itemName} onChange={change} placeholder="e.g. Black leather wallet" /></label><label>Category<select name="category" value={form.category} onChange={change}><option value="">Select category</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label><label className="full">Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Add identifying details..." /></label><label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Library, 2nd floor" /></label><label>{type === 'Lost' ? 'Date lost' : 'Date found'}<input type="date" name="date" value={form.date} onChange={change} /></label><label className="full">Contact information<input name="contact" value={form.contact} onChange={change} placeholder="Email or phone number" /></label></div>{error && <p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="button button-ghost" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Saving...' : editingItem ? 'Save changes' : 'Submit report'}</button></div></form></div></div>;
}
