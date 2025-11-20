'use client';

import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        projectNeeds: '',
        message: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const projectOptions = [
        'Custom Software Development',
        'Web Application',
        'Mobile Application',
        'Cloud Solutions',
        'IT Consulting',
        'System Integration',
        'Digital Transformation',
        'Other'
    ];

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.company.trim()) {
            newErrors.company = 'Company name is required';
        }

        if (!formData.projectNeeds) {
            newErrors.projectNeeds = 'Please select your project needs';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitSuccess(true);
            setFormData({
                name: '',
                email: '',
                company: '',
                projectNeeds: '',
                message: ''
            });

            // Reset success message after 5 seconds
            setTimeout(() => {
                setSubmitSuccess(false);
            }, 5000);
        }, 1500);
    };

    return (
        <div className="w-full max-w-2xl">
            {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <p className="text-green-700 dark:text-green-400 font-medium">
                            Thank you! We'll get back to you within 24 hours.
                        </p>
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                        Full Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.name
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-gray-300 dark:border-gray-700 focus:border-primary'
                            } bg-white dark:bg-gray-900 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors`}
                        placeholder="John Doe"
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                </div>

                {/* Email Field */}
                <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                        Email Address *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.email
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-gray-300 dark:border-gray-700 focus:border-primary'
                            } bg-white dark:bg-gray-900 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors`}
                        placeholder="john@company.com"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                </div>

                {/* Company Field */}
                <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-foreground mb-2">
                        Company Name *
                    </label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.company
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-gray-300 dark:border-gray-700 focus:border-primary'
                            } bg-white dark:bg-gray-900 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors`}
                        placeholder="Your Company"
                    />
                    {errors.company && (
                        <p className="mt-1 text-sm text-red-500">{errors.company}</p>
                    )}
                </div>

                {/* Project Needs Field */}
                <div>
                    <label htmlFor="projectNeeds" className="block text-sm font-semibold text-foreground mb-2">
                        Project Needs *
                    </label>
                    <select
                        id="projectNeeds"
                        name="projectNeeds"
                        value={formData.projectNeeds}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.projectNeeds
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-gray-300 dark:border-gray-700 focus:border-primary'
                            } bg-white dark:bg-gray-900 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors`}
                    >
                        <option value="">Select a service</option>
                        {projectOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                    {errors.projectNeeds && (
                        <p className="mt-1 text-sm text-red-500">{errors.projectNeeds}</p>
                    )}
                </div>

                {/* Message Field */}
                <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                        Project Details *
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.message
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-gray-300 dark:border-gray-700 focus:border-primary'
                            } bg-white dark:bg-gray-900 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors resize-none`}
                        placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                    />
                    {errors.message && (
                        <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold text-lg transition-all duration-200 ${isSubmitting
                            ? 'opacity-70 cursor-not-allowed'
                            : 'hover:shadow-xl hover:scale-105'
                        }`}
                >
                    {isSubmitting ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Sending...
                        </span>
                    ) : (
                        'Send Message'
                    )}
                </button>
            </form>
        </div>
    );
}
