import './NavBar.css';
import { Link } from 'react-router-dom';
import React from 'react';


const NavBar = () => {
    return (
        <div className="NavBar">
            <ul className="navbar-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/new">Add Creator</Link></li>
            </ul>
        </div>
    );
}

export default NavBar;