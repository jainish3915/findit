import React from 'react';

function formatDate(date) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? 'Unknown date' : new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(parsed);
}

export default function ItemDetails({ item, onClose, onEdit, onClaim }) {
  if (!item) return null;
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <article className="details-modal" onMouseDown={(event) => event.stopPropagation()}>
      <div className="details-cover"><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type} report</span><button className="icon-button close-button" onClick={onClose} aria-label="Close item details">×</button><div className={`details-symbol ${item.type.toLowerCase()}`}>{item.type === 'Lost' ? '↗' : '✓'}</div></div>
      <div className="details-body"><div className="details-title-row"><div><p className="eyebrow">Report details</p><h2>{item.itemName}</h2></div><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></div><p className="details-description">{item.description}</p><div className="details-facts"><div><span className="fact-label">Category</span><strong>{item.category}</strong></div><div><span className="fact-label">Location</span><strong>{item.location}</strong></div><div><span className="fact-label">Date {item.type === 'Lost' ? 'lost' : 'found'}</span><strong>{formatDate(item.date)}</strong></div><div><span className="fact-label">Contact</span><strong>{item.contact}</strong></div></div><div className="details-actions">{item.status === 'Active' && <button className="button button-primary" onClick={() => onClaim(item)}>Mark as claimed</button>}<button className="button button-outline" onClick={() => { onClose(); onEdit(item); }}>Edit report</button></div></div>
    </article>
  </div>;
}
