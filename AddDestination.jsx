import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSave, FaArrowLeft } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import { destinationsAPI } from '../services/api';
import { toast } from 'react-toastify';

const AddDestination = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        country: '',
        image: '',
        description: '',
        packagePrice: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.country || !formData.description || !formData.packagePrice) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (formData.packagePrice <= 0) {
            toast.error('Package price must be greater than 0');
            return;
        }

        setLoading(true);
        try {
            const dataToSubmit = {
                ...formData,
                packagePrice: parseFloat(formData.packagePrice),
                image: formData.image || 'https://via.placeholder.com/800x600?text=Destination',
            };

            await destinationsAPI.create(dataToSubmit);
            toast.success('Destination added successfully!');
            navigate('/destinations');
        } catch (error) {
            console.error('Error adding destination:', error);
            toast.error('Failed to add destination');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-fadeIn">
                    <button
                        onClick={() => navigate('/destinations')}
                        className="glass-button-secondary inline-flex items-center gap-2 mb-4"
                    >
                        <FaArrowLeft />
                        Back to Destinations
                    </button>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                        Add New Destination
                    </h1>
                    <p className="text-xl text-gray-300">
                        Create a new destination for travelers to explore
                    </p>
                </div>

                {/* Form */}
                <GlassCard className="animate-slideUp" hover={false}>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-200 mb-2">
                                Destination Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g., Santorini"
                                className="glass-input w-full"
                                required
                            />
                        </div>

                        {/* Country */}
                        <div>
                            <label htmlFor="country" className="block text-sm font-semibold text-gray-200 mb-2">
                                Country *
                            </label>
                            <input
                                type="text"
                                id="country"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                placeholder="e.g., Greece"
                                className="glass-input w-full"
                                required
                            />
                        </div>

                        {/* Image URL */}
                        <div>
                            <label htmlFor="image" className="block text-sm font-semibold text-gray-200 mb-2">
                                Image URL
                            </label>
                            <input
                                type="url"
                                id="image"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                className="glass-input w-full"
                            />
                            <p className="text-xs text-gray-400 mt-1">
                                Optional: Leave blank for default image
                            </p>
                        </div>

                        {/* Package Price */}
                        <div>
                            <label htmlFor="packagePrice" className="block text-sm font-semibold text-gray-200 mb-2">
                                Package Price (USD) *
                            </label>
                            <input
                                type="number"
                                id="packagePrice"
                                name="packagePrice"
                                value={formData.packagePrice}
                                onChange={handleChange}
                                placeholder="1299"
                                min="0"
                                step="0.01"
                                className="glass-input w-full"
                                required
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-semibold text-gray-200 mb-2">
                                Description *
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe what makes this destination special..."
                                rows="5"
                                className="glass-input w-full resize-none"
                                required
                            />
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="glass-button flex-1 flex items-center justify-center gap-2"
                            >
                                <FaSave />
                                {loading ? 'Adding...' : 'Add Destination'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/destinations')}
                                className="glass-button-secondary flex-1"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </div>
    );
};

export default AddDestination;
