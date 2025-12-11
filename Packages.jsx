import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaMapMarkerAlt, FaClock, FaDollarSign } from 'react-icons/fa';
import { MdLocalActivity } from 'react-icons/md';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { packagesAPI, destinationsAPI } from '../services/api';
import { toast } from 'react-toastify';

const Packages = () => {
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        destinationId: '',
        days: '',
        nights: '',
        price: '',
        activities: '',
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [packagesRes, destinationsRes] = await Promise.all([
                packagesAPI.getAll(),
                destinationsAPI.getAll(),
            ]);
            setPackages(packagesRes.data);
            setDestinations(destinationsRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Failed to load packages');
            setLoading(false);
        }
    };

    const getDestinationName = (destinationId) => {
        const destination = destinations.find((d) => d.id === parseInt(destinationId));
        return destination ? destination.name : 'Unknown';
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.destinationId || !formData.days || !formData.nights || !formData.price) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            const dataToSubmit = {
                destinationId: parseInt(formData.destinationId),
                days: parseInt(formData.days),
                nights: parseInt(formData.nights),
                price: parseFloat(formData.price),
                activities: formData.activities
                    ? formData.activities.split(',').map((a) => a.trim()).filter((a) => a)
                    : [],
            };

            if (editingId) {
                await packagesAPI.update(editingId, dataToSubmit);
                toast.success('Package updated successfully!');
            } else {
                await packagesAPI.create(dataToSubmit);
                toast.success('Package added successfully!');
            }

            resetForm();
            fetchData();
        } catch (error) {
            console.error('Error saving package:', error);
            toast.error('Failed to save package');
        }
    };

    const handleEdit = (pkg) => {
        setEditingId(pkg.id);
        setFormData({
            destinationId: pkg.destinationId.toString(),
            days: pkg.days.toString(),
            nights: pkg.nights.toString(),
            price: pkg.price.toString(),
            activities: pkg.activities.join(', '),
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this package?')) {
            try {
                await packagesAPI.delete(id);
                toast.success('Package deleted successfully!');
                fetchData();
            } catch (error) {
                console.error('Error deleting package:', error);
                toast.error('Failed to delete package');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            destinationId: '',
            days: '',
            nights: '',
            price: '',
            activities: '',
        });
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-fadeIn">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                        Travel Packages
                    </h1>
                    <p className="text-xl text-gray-300">
                        Manage tour packages for different destinations
                    </p>
                </div>

                {/* Add Package Button */}
                <div className="mb-8">
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="glass-button inline-flex items-center gap-2"
                    >
                        <FaPlus />
                        {showForm ? 'Cancel' : 'Add New Package'}
                    </button>
                </div>

                {/* Form */}
                {showForm && (
                    <GlassCard className="mb-8 animate-slideUp" hover={false}>
                        <h2 className="text-2xl font-bold mb-6">
                            {editingId ? 'Edit Package' : 'Add New Package'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Destination */}
                                <div>
                                    <label htmlFor="destinationId" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Destination *
                                    </label>
                                    <select
                                        id="destinationId"
                                        name="destinationId"
                                        value={formData.destinationId}
                                        onChange={handleChange}
                                        className="glass-input w-full"
                                        required
                                    >
                                        <option value="">Select Destination</option>
                                        {destinations.map((dest) => (
                                            <option key={dest.id} value={dest.id} className="bg-slate-800">
                                                {dest.name}, {dest.country}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Days */}
                                <div>
                                    <label htmlFor="days" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Days *
                                    </label>
                                    <input
                                        type="number"
                                        id="days"
                                        name="days"
                                        value={formData.days}
                                        onChange={handleChange}
                                        placeholder="7"
                                        min="1"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>

                                {/* Nights */}
                                <div>
                                    <label htmlFor="nights" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Nights *
                                    </label>
                                    <input
                                        type="number"
                                        id="nights"
                                        name="nights"
                                        value={formData.nights}
                                        onChange={handleChange}
                                        placeholder="6"
                                        min="0"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label htmlFor="price" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Price (USD) *
                                    </label>
                                    <input
                                        type="number"
                                        id="price"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="1299"
                                        min="0"
                                        step="0.01"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Activities */}
                            <div>
                                <label htmlFor="activities" className="block text-sm font-semibold text-gray-200 mb-2">
                                    Activities (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    id="activities"
                                    name="activities"
                                    value={formData.activities}
                                    onChange={handleChange}
                                    placeholder="Beach Tour, City Walk, Museum Visit"
                                    className="glass-input w-full"
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4">
                                <button type="submit" className="glass-button flex-1">
                                    {editingId ? 'Update Package' : 'Add Package'}
                                </button>
                                <button type="button" onClick={resetForm} className="glass-button-secondary flex-1">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </GlassCard>
                )}

                {/* Packages List */}
                {loading ? (
                    <LoadingSpinner />
                ) : packages.length === 0 ? (
                    <GlassCard hover={false}>
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-300 mb-4">No packages available.</p>
                            <button onClick={() => setShowForm(true)} className="glass-button inline-flex items-center gap-2">
                                <FaPlus />
                                Add First Package
                            </button>
                        </div>
                    </GlassCard>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {packages.map((pkg, index) => (
                            <div
                                key={pkg.id}
                                className="animate-fadeIn"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <GlassCard className="h-full flex flex-col">
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <h3 className="text-2xl font-bold flex items-center gap-2">
                                                <FaMapMarkerAlt className="text-purple-400" />
                                                {getDestinationName(pkg.destinationId)}
                                            </h3>
                                            <div className="bg-gradient-to-r from-indigo-500/60 via-purple-500/60 to-cyan-400/60 px-3 py-1 rounded-lg">
                                                <span className="text-sm font-semibold flex items-center gap-1">
                                                    <FaDollarSign className="text-xs" />
                                                    {pkg.price}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="space-y-3 mb-4">
                                            <div className="flex items-center gap-2 text-gray-300">
                                                <FaClock className="text-cyan-400" />
                                                <span>{pkg.days} Days / {pkg.nights} Nights</span>
                                            </div>

                                            {pkg.activities && pkg.activities.length > 0 && (
                                                <div>
                                                    <div className="flex items-center gap-2 text-gray-300 mb-2">
                                                        <MdLocalActivity className="text-cyan-400" />
                                                        <span className="font-semibold">Activities:</span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {pkg.activities.map((activity, idx) => (
                                                            <span
                                                                key={idx}
                                                                className="bg-white/10 px-3 py-1 rounded-lg text-sm"
                                                            >
                                                                {activity}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 mt-4">
                                        <button
                                            onClick={() => handleEdit(pkg)}
                                            className="flex-1 glass-button-secondary flex items-center justify-center gap-2 text-sm py-2"
                                        >
                                            <FaEdit />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(pkg.id)}
                                            className="flex-1 glass-button-danger flex items-center justify-center gap-2 text-sm"
                                        >
                                            <FaTrash />
                                            Delete
                                        </button>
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

export default Packages;
