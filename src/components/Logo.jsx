import React from 'react';
import logoImage from '../assets/easy_track_logo.png';

const Logo = ({ size = 40 }) => {
    return (
        <img
            src={logoImage}
            alt="Easy Track Logo"
            width={size}
            height={size}
            className="app-logo"
        />
    );
};

export default Logo;
