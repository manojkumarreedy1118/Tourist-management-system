import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaSave, FaArrowLeft } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { destinationsAPI } from '../services/api';
import { toast } from 'react-toastify';

const EditDestination = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        country: '',
        image: '',
        description: '',
        packagePrice: '',
    });

    useEffect(() => {
        fetchDestination();
    }, [id]);

    const fetchDestination = async () => {
        try {
            const response = await destinationsAPI.getById(id);
            setFormData(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching destination:', error);
            toast.error('Failed to load destination');
            navigate('/destinations');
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

        // Validation
        if (!formData.name || !formData.country || !formData.description || !formData.packagePrice) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (formData.packagePrice <= 0) {
            toast.error('Package price must be greater than 0');
            return;
        }

        setSubmitting(true);
        try {
            const dataToSubmit = {
                ...formData,
                packagePrice: parseFloat(formData.packagePrice),
            };

            await destinationsAPI.update(id, dataToSubmit);
            toast.success('Destination updated successfully!');
            navigate('/destinations');
        } catch (error) {
            console.error('Error updating destination:', error);
            toast.error('Failed to update destination');
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-24">
                <LoadingSpinner />
            </div>
        );
    }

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
                        Edit Destination
                    </h1>
                    <p className="text-xl text-gray-300">
                        Update destination information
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
                                disabled={submitting}
                                className="glass-button flex-1 flex items-center justify-center gap-2"
                            >
                                <FaSave />
                                {submitting ? 'Updating...' : 'Update Destination'}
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

export default EditDestination;
