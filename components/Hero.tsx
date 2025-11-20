'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-emerald-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-40">
                <div className="text-center space-y-8">
                    {/* Main Headline */}
                    <h1
                        className={`text-5xl md:text-6xl lg:text-7xl font-bold leading-tight transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        Transform Your Vision
                        <br />
                        Into{' '}
                        <span className="gradient-text">
                            Digital Excellence
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p
                        className={`text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        Leading software development and IT solutions provider, empowering businesses
                        through innovative technology and scalable digital solutions.
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <Link
                            href="/contact"
                            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
                        >
                            Discuss a Project
                        </Link>
                        <Link
                            href="/portfolio"
                            className="px-8 py-4 bg-white dark:bg-gray-800 text-foreground border-2 border-gray-200 dark:border-gray-700 rounded-lg font-semibold text-lg hover:border-primary hover:shadow-lg transition-all duration-200"
                        >
                            View Our Work
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div
                        className={`pt-12 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                            Trusted by leading companies across Indonesia
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
                            {/* Placeholder for client logos - you can replace with actual logos */}
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="w-32 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center"
                                >
                                    <span className="text-gray-400 dark:text-gray-500 text-xs font-semibold">
                                        Client {i}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg
                    className="w-6 h-6 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                </svg>
            </div>
        </section>
    );
}
