import React from 'react';
import './Header.css';
import logo from './logo.png'; // 👈 place a logo.png inside Header/ folder

const Header = ({ headTitle, headerExpanded }) => {
    return (
        <div className="head-container">
            <img
                src={logo}
                alt="header logo"
                className={`head-image ${headerExpanded ? 'head-image-expanded' : 'head-image-contracted'}`}
            />
            <h1 className="head-text">{headTitle}</h1>
        </div>
    );
};

export default Header;
