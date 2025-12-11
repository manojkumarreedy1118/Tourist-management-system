import React from 'react';
import { FaGithub, FaTwitter, FaLinkedin, FaHeart } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="mt-20 bg-white/5 backdrop-blur-xl border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                            TouristHub
                        </h3>
                        <p className="text-gray-300 text-sm">
                            Your gateway to unforgettable travel experiences. Explore the world with our curated destinations and packages.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/" className="hover:text-purple-400 transition-colors">Home</a></li>
                            <li><a href="/destinations" className="hover:text-purple-400 transition-colors">Destinations</a></li>
                            <li><a href="/packages" className="hover:text-purple-400 transition-colors">Packages</a></li>
                            <li><a href="/bookings" className="hover:text-purple-400 transition-colors">Bookings</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-white">Connect With Us</h3>
                        <div className="flex space-x-4">
                            <a
                                href="#"
                                className="p-3 bg-white/10 rounded-xl hover:bg-white/20 hover:scale-110 transition-all duration-300"
                            >
                                <FaGithub className="text-xl" />
                            </a>
                            <a
                                href="#"
                                className="p-3 bg-white/10 rounded-xl hover:bg-white/20 hover:scale-110 transition-all duration-300"
                            >
                                <FaTwitter className="text-xl" />
                            </a>
                            <a
                                href="#"
                                className="p-3 bg-white/10 rounded-xl hover:bg-white/20 hover:scale-110 transition-all duration-300"
                            >
                                <FaLinkedin className="text-xl" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                    <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
                        Made with <FaHeart className="text-red-400" /> by TouristHub Team © 2024
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
