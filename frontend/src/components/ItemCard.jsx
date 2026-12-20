import React from 'react';

function formatDate(date) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? 'Unknown date' : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(parsed);
}

export default function ItemCard({ item, onView, onEdit, onDelete, onClaim }) {
  const icon = { Electronics: 'E', Documents: 'D', Keys: 'K', 'Wallet & Cards': 'W', Bags: 'B', Books: 'B', Clothing: 'C', Other: 'F' }[item.category] || 'F';
  return <article className="item-card"><div className="card-top"><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type}</span><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></div><button className="item-card-main" onClick={() => onView(item)} aria-label={`View details for ${item.itemName}`}><div className="item-title"><span className={`item-icon ${item.type.toLowerCase()}`}>{icon}</span><div><h3>{item.itemName}</h3><p>{item.category}</p></div></div><p className="description">{item.description}</p></button><div className="item-meta"><span>Location <strong>{item.location}</strong></span><span>Date <strong>{formatDate(item.date)}</strong></span></div><div className="card-footer"><span className="contact">{item.contact}</span><div className="card-actions"><button className="text-button view-link" onClick={() => onView(item)}>View details</button>{item.status === 'Active' && <button className="claim-link" onClick={() => onClaim(item)}>Claim</button>}<button className="text-button" onClick={() => onEdit(item)}>Edit</button><button className="text-button danger" onClick={() => onDelete(item)}>Delete</button></div></div></article>;
}
