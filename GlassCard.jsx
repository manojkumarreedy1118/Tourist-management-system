import React from 'react';

const GlassCard = ({ children, className = '', hover = true }) => {
    const hoverClass = hover ? 'hover:-translate-y-1 hover:scale-[1.02]' : '';

    return (
        <div
            className={`bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 rounded-2xl p-6 transition-all duration-300 ${hoverClass} ${className}`}
        >
            {children}
        </div>
    );
};

export default GlassCard;
