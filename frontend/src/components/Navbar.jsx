import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Cpu, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand" onClick={() => setIsOpen(false)}>
        <Cpu size={24} />
        <span>AgentHub</span>
      </NavLink>
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <div className={`navbar-links ${isOpen ? 'mobile-open' : ''}`} onClick={() => setIsOpen(false)}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/marketplace">Marketplace</NavLink>
        <NavLink to="/tools">Free AI Tools</NavLink>
        <NavLink to="/add-agent" className="btn-primary">+ Publish Agent</NavLink>
      </div>
    </nav>
  );
}
