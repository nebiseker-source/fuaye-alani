import React from 'react';
import { Search, User, ShoppingCart, Film, MapPin, Star, Users, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-accent">FUAYE</span>
        <span className="logo-text">ALANI</span>
      </Link>
      
      <ul className="navbar-links">
        <li><Link to="/plays"><Film size={18} /> Oyunlar</Link></li>
        <li><Link to="/venues"><MapPin size={18} /> Sahneler</Link></li>
        <li><Link to="/groups"><Users size={18} /> Topluluklar</Link></li>
        <li><Link to="/artists"><Star size={18} /> Sanatçılar</Link></li>
        <li><Link to="/news"><Newspaper size={18} /> Haberler</Link></li>
      </ul>

      <div className="navbar-search">
        <Search size={16} className="search-icon" />
        <input type="text" placeholder="Oyun, Sanatçı veya Sahne ara..." />
      </div>

      <div className="navbar-actions">
        <div className="user-profile">
          <User size={20} />
          <span>Üye Girişi</span>
        </div>
        <Link to="/checkout" className="cart-icon">
          <ShoppingCart size={20} />
          <span className="cart-badge">2</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
