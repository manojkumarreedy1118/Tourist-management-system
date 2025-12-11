import React, { useState, useEffect } from 'react';
import { FaPlus, FaTrash, FaUser, FaEnvelope, FaMapMarkerAlt, FaUsers, FaCalendar } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { bookingsAPI } from '../services/api';
import { toast } from 'react-toastify';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        customerName: '',
        email: '',
        destination: '',
        members: '',
        date: '',
    });

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await bookingsAPI.getAll();
            setBookings(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error('Failed to load bookings');
            setLoading(false);
        }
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

        if (!formData.customerName || !formData.email || !formData.destination || !formData.members || !formData.date) {
            toast.error('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error('Please enter a valid email address');
            return;
        }

        try {
            const dataToSubmit = {
                ...formData,
                members: parseInt(formData.members),
            };

            await bookingsAPI.create(dataToSubmit);
            toast.success('Booking created successfully!');
            resetForm();
            fetchBookings();
        } catch (error) {
            console.error('Error creating booking:', error);
            toast.error('Failed to create booking');
        }
    };

    const handleDelete = async (id, customerName) => {
        if (window.confirm(`Are you sure you want to delete booking for ${customerName}?`)) {
            try {
                await bookingsAPI.delete(id);
                toast.success('Booking deleted successfully!');
                fetchBookings();
            } catch (error) {
                console.error('Error deleting booking:', error);
                toast.error('Failed to delete booking');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            customerName: '',
            email: '',
            destination: '',
            members: '',
            date: '',
        });
        setShowForm(false);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-fadeIn">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                        Bookings
                    </h1>
                    <p className="text-xl text-gray-300">
                        Manage customer bookings and reservations
                    </p>
                </div>

                {/* Add Booking Button */}
                <div className="mb-8">
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="glass-button inline-flex items-center gap-2"
                    >
                        <FaPlus />
                        {showForm ? 'Cancel' : 'New Booking'}
                    </button>
                </div>

                {/* Booking Form */}
                {showForm && (
                    <GlassCard className="mb-8 animate-slideUp" hover={false}>
                        <h2 className="text-2xl font-bold mb-6">Create New Booking</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Customer Name */}
                                <div>
                                    <label htmlFor="customerName" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Customer Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="customerName"
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>

                                {/* Destination */}
                                <div>
                                    <label htmlFor="destination" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Destination *
                                    </label>
                                    <input
                                        type="text"
                                        id="destination"
                                        name="destination"
                                        value={formData.destination}
                                        onChange={handleChange}
                                        placeholder="Santorini"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>

                                {/* Members */}
                                <div>
                                    <label htmlFor="members" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Number of Members *
                                    </label>
                                    <input
                                        type="number"
                                        id="members"
                                        name="members"
                                        value={formData.members}
                                        onChange={handleChange}
                                        placeholder="2"
                                        min="1"
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>

                                {/* Date */}
                                <div className="md:col-span-2">
                                    <label htmlFor="date" className="block text-sm font-semibold text-gray-200 mb-2">
                                        Travel Date *
                                    </label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="glass-input w-full"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4">
                                <button type="submit" className="glass-button flex-1">
                                    Create Booking
                                </button>
                                <button type="button" onClick={resetForm} className="glass-button-secondary flex-1">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </GlassCard>
                )}

                {/* Bookings List */}
                {loading ? (
                    <LoadingSpinner />
                ) : bookings.length === 0 ? (
                    <GlassCard hover={false}>
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-300 mb-4">No bookings yet.</p>
                            <button onClick={() => setShowForm(true)} className="glass-button inline-flex items-center gap-2">
                                <FaPlus />
                                Create First Booking
                            </button>
                        </div>
                    </GlassCard>
                ) : (
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold mb-4">All Bookings ({bookings.length})</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {bookings.map((booking, index) => (
                                <div
                                    key={booking.id}
                                    className="animate-fadeIn"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <GlassCard>
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                                                {/* Customer Name */}
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-cyan-400/40 p-3 rounded-xl">
                                                        <FaUser className="text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Customer</p>
                                                        <p className="font-semibold">{booking.customerName}</p>
                                                    </div>
                                                </div>

                                                {/* Email */}
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-gradient-to-r from-purple-500/40 via-cyan-400/40 to-indigo-500/40 p-3 rounded-xl">
                                                        <FaEnvelope className="text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Email</p>
                                                        <p className="font-semibold text-sm truncate">{booking.email}</p>
                                                    </div>
                                                </div>

                                                {/* Destination */}
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-gradient-to-r from-cyan-400/40 via-indigo-500/40 to-purple-500/40 p-3 rounded-xl">
                                                        <FaMapMarkerAlt className="text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Destination</p>
                                                        <p className="font-semibold">{booking.destination}</p>
                                                    </div>
                                                </div>

                                                {/* Members */}
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-cyan-400/40 p-3 rounded-xl">
                                                        <FaUsers className="text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Members</p>
                                                        <p className="font-semibold">{booking.members}</p>
                                                    </div>
                                                </div>

                                                {/* Date */}
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-gradient-to-r from-purple-500/40 via-cyan-400/40 to-indigo-500/40 p-3 rounded-xl">
                                                        <FaCalendar className="text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Travel Date</p>
                                                        <p className="font-semibold text-sm">{formatDate(booking.date)}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Delete Button */}
                                            <button
                                                onClick={() => handleDelete(booking.id, booking.customerName)}
                                                className="glass-button-danger flex items-center justify-center gap-2 md:w-auto"
                                            >
                                                <FaTrash />
                                                Delete
                                            </button>
                                        </div>
                                    </GlassCard>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Bookings;
