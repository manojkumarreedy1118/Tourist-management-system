import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaArrowRight, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { destinationsAPI } from '../services/api';

const Home = () => {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDestinations();
    }, []);

    const fetchDestinations = async () => {
        try {
            const response = await destinationsAPI.getAll();
            setDestinations(response.data.slice(0, 3)); // Show only 3 featured destinations
            setLoading(false);
        } catch (error) {
            console.error('Error fetching destinations:', error);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 max-w-6xl mx-auto text-center animate-fadeIn">
                    <GlassCard className="p-12 md:p-16" hover={false}>
                        <div className="mb-6 flex justify-center">
                            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 p-4 rounded-2xl">
                                <FaPlane className="text-5xl text-white" />
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                            Explore the World
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                            Discover breathtaking destinations, create unforgettable memories, and embark on the journey of a lifetime.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/destinations" className="glass-button inline-flex items-center justify-center gap-2">
                                Explore Destinations
                                <FaArrowRight />
                            </Link>
                            <Link to="/bookings" className="glass-button-secondary inline-flex items-center justify-center gap-2">
                                Book Now
                            </Link>
                        </div>
                    </GlassCard>
                </div>
            </section>

            {/* Featured Destinations Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-12 animate-slideUp">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                        Featured Destinations
                    </h2>
                    <p className="text-xl text-gray-300">
                        Handpicked destinations for your next adventure
                    </p>
                </div>

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {destinations.map((destination, index) => (
                            <div
                                key={destination.id}
                                className="animate-fadeIn"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <GlassCard className="h-full overflow-hidden">
                                    <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
                                        <img
                                            src={destination.image}
                                            alt={destination.name}
                                            className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-3 right-3 bg-gradient-to-r from-indigo-500/80 via-purple-500/80 to-cyan-400/80 backdrop-blur-sm px-3 py-1 rounded-lg">
                                            <span className="text-sm font-semibold flex items-center gap-1">
                                                <FaDollarSign className="text-xs" />
                                                {destination.packagePrice}
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>

                                    <div className="flex items-center gap-2 text-gray-300 mb-3">
                                        <FaMapMarkerAlt className="text-purple-400" />
                                        <span>{destination.country}</span>
                                    </div>

                                    <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                                        {destination.description}
                                    </p>

                                    <Link
                                        to={`/destinations`}
                                        className="inline-flex items-center gap-2 text-purple-400 hover:text-cyan-400 font-semibold transition-colors"
                                    >
                                        Learn More
                                        <FaArrowRight />
                                    </Link>
                                </GlassCard>
                            </div>
                        ))}
                    </div>
                )}

                <div className="text-center mt-12">
                    <Link to="/destinations" className="glass-button inline-flex items-center gap-2">
                        View All Destinations
                        <FaArrowRight />
                    </Link>
                </div>
            </section>

            {/* Stats Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <GlassCard hover={false}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                50+
                            </div>
                            <div className="text-gray-300 text-lg">Destinations</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                10K+
                            </div>
                            <div className="text-gray-300 text-lg">Happy Travelers</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                                98%
                            </div>
                            <div className="text-gray-300 text-lg">Satisfaction Rate</div>
                        </div>
                    </div>
                </GlassCard>
            </section>
        </div>
    );
};

export default Home;
