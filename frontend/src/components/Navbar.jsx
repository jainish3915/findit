import React from 'react';

export default function Navbar({ onReport }) {
  return <header className="navbar"><div className="nav-inner"><a className="brand" href="#top"><span className="brand-mark">F</span><span>Find<span className="brand-accent">It</span></span></a><div className="nav-context"><span className="nav-live"><i className="live-dot" />Community board</span><nav><a href="#browse">Browse items</a><a href="#about">How it works</a><button className="button button-primary nav-button" onClick={() => onReport('Lost')}>Report an item <span>+</span></button></nav></div></div></header>;
}
