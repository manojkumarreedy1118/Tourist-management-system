import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { destinationsAPI } from '../services/api';
import { toast } from 'react-toastify';

const Destinations = () => {
    const [destinations, setDestinations] = useState([]);
    const [filteredDestinations, setFilteredDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchDestinations();
    }, []);

    useEffect(() => {
        const filtered = destinations.filter(
            (dest) =>
                dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                dest.country.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredDestinations(filtered);
    }, [searchTerm, destinations]);

    const fetchDestinations = async () => {
        try {
            const response = await destinationsAPI.getAll();
            setDestinations(response.data);
            setFilteredDestinations(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching destinations:', error);
            toast.error('Failed to load destinations');
            setLoading(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete ${name}?`)) {
            try {
                await destinationsAPI.delete(id);
                toast.success(`${name} deleted successfully!`);
                fetchDestinations();
            } catch (error) {
                console.error('Error deleting destination:', error);
                toast.error('Failed to delete destination');
            }
        }
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-fadeIn">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                        All Destinations
                    </h1>
                    <p className="text-xl text-gray-300">
                        Discover amazing places around the world
                    </p>
                </div>

                {/* Search and Add Button */}
                <div className="mb-8 flex flex-col sm:flex-row gap-4 animate-slideUp">
                    <div className="flex-1 relative">
                        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search destinations or countries..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="glass-input w-full pl-12"
                        />
                    </div>
                    <Link to="/destinations/add" className="glass-button inline-flex items-center justify-center gap-2 whitespace-nowrap">
                        <FaPlus />
                        Add Destination
                    </Link>
                </div>

                {/* Destinations Grid */}
                {loading ? (
                    <LoadingSpinner />
                ) : filteredDestinations.length === 0 ? (
                    <GlassCard hover={false}>
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-300">
                                {searchTerm ? 'No destinations found matching your search.' : 'No destinations available.'}
                            </p>
                            {!searchTerm && (
                                <Link to="/destinations/add" className="glass-button inline-flex items-center gap-2 mt-4">
                                    <FaPlus />
                                    Add First Destination
                                </Link>
                            )}
                        </div>
                    </GlassCard>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDestinations.map((destination, index) => (
                            <div
                                key={destination.id}
                                className="animate-fadeIn"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <GlassCard className="h-full flex flex-col">
                                    {/* Image */}
                                    <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
                                        <img
                                            src={destination.image}
                                            alt={destination.name}
                                            className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/800x600?text=No+Image';
                                            }}
                                        />
                                        <div className="absolute top-3 right-3 bg-gradient-to-r from-indigo-500/80 via-purple-500/80 to-cyan-400/80 backdrop-blur-sm px-3 py-1 rounded-lg">
                                            <span className="text-sm font-semibold flex items-center gap-1">
                                                <FaDollarSign className="text-xs" />
                                                {destination.packagePrice}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 flex flex-col">
                                        <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>

                                        <div className="flex items-center gap-2 text-gray-300 mb-3">
                                            <FaMapMarkerAlt className="text-purple-400" />
                                            <span>{destination.country}</span>
                                        </div>

                                        <p className="text-gray-300 text-sm mb-4 flex-1 line-clamp-3">
                                            {destination.description}
                                        </p>

                                        {/* Action Buttons */}
                                        <div className="flex gap-2 mt-auto">
                                            <Link
                                                to={`/destinations/edit/${destination.id}`}
                                                className="flex-1 glass-button-secondary flex items-center justify-center gap-2 text-sm py-2"
                                            >
                                                <FaEdit />
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(destination.id, destination.name)}
                                                className="flex-1 glass-button-danger flex items-center justify-center gap-2 text-sm"
                                            >
                                                <FaTrash />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Destinations;
