'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PortfolioPage() {
    const [activeFilter, setActiveFilter] = useState('All');

    const categories = ['All', 'Enterprise', 'Web', 'Mobile', 'Cloud'];

    const projects = [
        {
            title: "Enterprise Resource Planning System",
            client: "Manufacturing Corp",
            description: "Comprehensive ERP solution integrating inventory management, production planning, and financial operations for a leading manufacturing company with 500+ employees.",
            longDescription: "This enterprise-grade solution streamlined operations across 5 departments, reducing processing time by 60% and improving data accuracy to 99.8%.",
            tech: ["React", "Node.js", "PostgreSQL", "AWS", "Redis"],
            category: "Enterprise",
            year: "2024",
            results: ["60% faster processing", "99.8% data accuracy", "500+ active users"]
        },
        {
            title: "Mobile Banking Application",
            client: "FinTech Startup",
            description: "Secure, user-friendly mobile banking app with real-time transactions, biometric authentication, and AI-powered financial insights.",
            longDescription: "Built from the ground up with security-first architecture, achieving 100,000+ downloads in the first 3 months with 4.8-star rating.",
            tech: ["React Native", "Firebase", "TensorFlow", "Stripe", "AWS"],
            category: "Mobile",
            year: "2024",
            results: ["100K+ downloads", "4.8★ rating", "Zero security incidents"]
        },
        {
            title: "E-Commerce Platform",
            client: "Retail Chain",
            description: "Scalable multi-vendor marketplace with advanced search, personalized recommendations, and seamless checkout experience.",
            longDescription: "Handled Black Friday traffic of 50,000 concurrent users with zero downtime, processing $2M in transactions in 24 hours.",
            tech: ["Next.js", "MongoDB", "Redis", "Elasticsearch", "Stripe"],
            category: "Web",
            year: "2023",
            results: ["50K concurrent users", "$2M in 24hrs", "Zero downtime"]
        },
        {
            title: "Healthcare Management System",
            client: "Medical Group",
            description: "HIPAA-compliant patient management system with telemedicine, appointment scheduling, and electronic health records.",
            longDescription: "Serving 10 clinics with 50+ doctors, managing 5,000+ patient records with full compliance and data security.",
            tech: ["Vue.js", "Python", "MySQL", "Docker", "AWS"],
            category: "Enterprise",
            year: "2023",
            results: ["10 clinics", "5K+ patients", "100% HIPAA compliant"]
        },
        {
            title: "Cloud Infrastructure Migration",
            client: "Insurance Company",
            description: "Complete migration of legacy on-premise infrastructure to AWS cloud with zero downtime and 40% cost reduction.",
            longDescription: "Migrated 50+ applications and 10TB of data to AWS, implementing auto-scaling and disaster recovery.",
            tech: ["AWS", "Terraform", "Kubernetes", "Docker", "Jenkins"],
            category: "Cloud",
            year: "2023",
            results: ["Zero downtime", "40% cost savings", "99.99% uptime"]
        },
        {
            title: "Logistics Management Platform",
            client: "Transportation Company",
            description: "Real-time fleet tracking, route optimization, and delivery management system for nationwide logistics operations.",
            longDescription: "Optimized delivery routes reducing fuel costs by 25% and improving on-time delivery rate to 98%.",
            tech: ["React", "Node.js", "MongoDB", "Google Maps API", "Socket.io"],
            category: "Web",
            year: "2023",
            results: ["25% fuel savings", "98% on-time delivery", "200+ vehicles tracked"]
        },
        {
            title: "Educational Mobile App",
            client: "EdTech Startup",
            description: "Interactive learning platform with video lessons, quizzes, progress tracking, and gamification elements.",
            longDescription: "Reached 50,000 students across Indonesia with 85% course completion rate and 4.7-star rating.",
            tech: ["Flutter", "Firebase", "Node.js", "MongoDB", "AWS"],
            category: "Mobile",
            year: "2022",
            results: ["50K students", "85% completion rate", "4.7★ rating"]
        },
        {
            title: "HR Management System",
            client: "Corporate Group",
            description: "Comprehensive HR solution with recruitment, payroll, performance management, and employee self-service portal.",
            longDescription: "Streamlined HR processes for 1,000+ employees across 3 companies, reducing administrative time by 50%.",
            tech: ["Angular", "Java Spring", "PostgreSQL", "Docker", "Azure"],
            category: "Enterprise",
            year: "2022",
            results: ["1K+ employees", "50% time savings", "3 companies integrated"]
        }
    ];

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-white via-teal-50/30 to-emerald-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                        Our <span className="gradient-text">Portfolio</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Explore our successful projects that have transformed businesses and delivered
                        measurable results across diverse industries.
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-8 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 sticky top-20 z-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${activeFilter === category
                                        ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg'
                                        : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filteredProjects.map((project, index) => (
                            <div
                                key={index}
                                className="group bg-white dark:bg-gray-950 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-primary hover:shadow-2xl transition-all duration-300"
                            >
                                {/* Project Image Placeholder */}
                                <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </div>
                                            <span className="text-white/80 text-sm font-semibold">{project.category}</span>
                                        </div>
                                    </div>
                                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300">
                                        {project.year}
                                    </div>
                                </div>

                                {/* Project Info */}
                                <div className="p-6 md:p-8">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                                            {project.category}
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">{project.client}</span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                                        {project.longDescription}
                                    </p>

                                    {/* Results */}
                                    <div className="mb-4 flex flex-wrap gap-2">
                                        {project.results.map((result, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-semibold rounded-lg"
                                            >
                                                ✓ {result}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-lg"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-accent">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Start Your Success Story?
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Let's create something amazing together. Contact us to discuss your project.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-4 bg-white text-primary rounded-lg font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
                    >
                        Get In Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
