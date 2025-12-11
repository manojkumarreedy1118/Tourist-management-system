import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPlane, FaBars, FaTimes } from 'react-icons/fa';
import { MdExplore, MdCardTravel, MdBookOnline } from 'react-icons/md';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Home', icon: <FaPlane /> },
        { path: '/destinations', label: 'Destinations', icon: <MdExplore /> },
        { path: '/packages', label: 'Packages', icon: <MdCardTravel /> },
        { path: '/bookings', label: 'Bookings', icon: <MdBookOnline /> },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-xl shadow-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                            <FaPlane className="text-white text-xl" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                            TouristHub
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${isActive(link.path)
                                        ? 'bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-cyan-400/40 shadow-lg'
                                        : 'hover:bg-white/10'
                                    }`}
                            >
                                <span className="text-lg">{link.icon}</span>
                                <span className="font-semibold">{link.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300"
                    >
                        {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-white/10 animate-slideUp">
                    <div className="px-4 py-4 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive(link.path)
                                        ? 'bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-cyan-400/40 shadow-lg'
                                        : 'hover:bg-white/10'
                                    }`}
                            >
                                <span className="text-xl">{link.icon}</span>
                                <span className="font-semibold">{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
