import Link from 'next/link';
import Image from 'next/image';

export default function PortfolioSection() {
    const projects = [
        {
            title: "Enterprise Resource Planning System",
            client: "Manufacturing Corp",
            description: "Comprehensive ERP solution integrating inventory, production, and financial management for a leading manufacturing company.",
            tech: ["React", "Node.js", "PostgreSQL", "AWS"],
            category: "Enterprise",
            image: "/placeholder-project-1.jpg"
        },
        {
            title: "Mobile Banking Application",
            client: "FinTech Startup",
            description: "Secure, user-friendly mobile banking app with real-time transactions, biometric authentication, and AI-powered insights.",
            tech: ["React Native", "Firebase", "TensorFlow", "Stripe"],
            category: "Mobile",
            image: "/placeholder-project-2.jpg"
        },
        {
            title: "E-Commerce Platform",
            client: "Retail Chain",
            description: "Scalable multi-vendor marketplace with advanced search, personalized recommendations, and seamless checkout experience.",
            tech: ["Next.js", "MongoDB", "Redis", "Elasticsearch"],
            category: "Web",
            image: "/placeholder-project-3.jpg"
        },
        {
            title: "Healthcare Management System",
            client: "Medical Group",
            description: "HIPAA-compliant patient management system with telemedicine, appointment scheduling, and electronic health records.",
            tech: ["Vue.js", "Python", "MySQL", "Docker"],
            category: "Enterprise",
            image: "/placeholder-project-4.jpg"
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-white dark:bg-gray-950">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        Explore our portfolio of successful projects that have transformed businesses
                        and delivered measurable results.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-primary hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Project Image Placeholder */}
                            <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <span className="text-white/60 text-sm font-medium">{project.category}</span>
                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            {/* Project Info */}
                            <div className="p-6 md:p-8">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                                        {project.category}
                                    </span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">{project.client}</span>
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                                    {project.description}
                                </p>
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

                {/* CTA */}
                <div className="text-center">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200"
                    >
                        View Full Portfolio
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
