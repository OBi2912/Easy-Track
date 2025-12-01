import React from 'react';

const StatsCard = ({ icon: Icon, label, value, color = 'primary' }) => {
    return (
        <div className={`stats-card stats-card-${color}`}>
            <div className="stats-card-icon">
                <Icon size={24} />
            </div>
            <div className="stats-card-content">
                <div className="stats-card-value">{value}</div>
                <div className="stats-card-label">{label}</div>
            </div>
        </div>
    );
};

export default StatsCard;
