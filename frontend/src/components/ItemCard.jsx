import React from 'react';

function formatDate(date) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? 'Unknown date' : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(parsed);
}
export default function ItemCard({ item, onEdit, onDelete, onClaim }) {
  const icon = { Electronics: '▣', Documents: '▤', Keys: '⌕', 'Wallet & Cards': '▰', Bags: '◇', Books: '▤', Clothing: '○', Other: '✦' }[item.category] || '✦';
  return <article className="item-card"><div className="card-top"><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type}</span><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></div><div className="item-title"><span className={`item-icon ${item.type.toLowerCase()}`}>{icon}</span><div><h3>{item.itemName}</h3><p>{item.category}</p></div></div><p className="description">{item.description}</p><div className="item-meta"><span>⌖ {item.location}</span><span>◷ {formatDate(item.date)}</span></div><div className="card-footer"><span className="contact">Contact: {item.contact}</span><div className="card-actions">{item.status === 'Active' && <button className="claim-link" onClick={() => onClaim(item)}>Mark claimed</button>}<button className="text-button" onClick={() => onEdit(item)}>Edit</button><button className="text-button danger" onClick={() => onDelete(item)}>Delete</button></div></div></article>;
}
