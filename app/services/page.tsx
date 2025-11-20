import ServicesSection from '@/components/ServicesSection';
import ProcessSection from '@/components/ProcessSection';
import Link from 'next/link';

export default function ServicesPage() {
    const detailedServices = [
        {
            category: "Software Development",
            services: [
                {
                    title: "Custom Enterprise Software",
                    description: "Build robust, scalable enterprise applications tailored to your specific business processes and workflows. Our solutions integrate seamlessly with your existing systems.",
                    features: [
                        "Legacy system modernization",
                        "Microservices architecture",
                        "API-first development",
                        "Real-time data processing",
                        "Advanced security protocols"
                    ]
                },
                {
                    title: "SaaS Product Development",
                    description: "Launch your software-as-a-service product with multi-tenancy, subscription management, and scalable cloud infrastructure.",
                    features: [
                        "Multi-tenant architecture",
                        "Subscription & billing integration",
                        "Auto-scaling infrastructure",
                        "Analytics & reporting dashboards",
                        "White-label capabilities"
                    ]
                }
            ]
        },
        {
            category: "Web & Mobile",
            services: [
                {
                    title: "Progressive Web Applications",
                    description: "Create fast, reliable, and engaging web applications that work offline and provide native app-like experiences.",
                    features: [
                        "Offline functionality",
                        "Push notifications",
                        "App-like navigation",
                        "Responsive design",
                        "SEO optimization"
                    ]
                },
                {
                    title: "Native & Cross-Platform Apps",
                    description: "Develop high-performance mobile applications for iOS and Android using native or cross-platform technologies.",
                    features: [
                        "iOS & Android development",
                        "React Native / Flutter",
                        "App Store optimization",
                        "In-app purchases",
                        "Push notification systems"
                    ]
                }
            ]
        },
        {
            category: "Cloud & Infrastructure",
            services: [
                {
                    title: "Cloud Migration & Optimization",
                    description: "Migrate your infrastructure to the cloud with zero downtime and optimize costs while improving performance.",
                    features: [
                        "AWS, Azure, GCP expertise",
                        "Zero-downtime migration",
                        "Cost optimization",
                        "Performance tuning",
                        "Disaster recovery planning"
                    ]
                },
                {
                    title: "DevOps & CI/CD",
                    description: "Implement automated deployment pipelines, infrastructure as code, and continuous integration/delivery practices.",
                    features: [
                        "Automated deployments",
                        "Infrastructure as Code",
                        "Container orchestration",
                        "Monitoring & logging",
                        "Security automation"
                    ]
                }
            ]
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-white via-teal-50/30 to-emerald-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                        Our <span className="gradient-text">Services</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Comprehensive technology solutions designed to accelerate your digital transformation
                        and drive sustainable business growth.
                    </p>
                </div>
            </section>

            {/* Services Overview */}
            <ServicesSection />

            {/* Detailed Services */}
            <section className="py-16 md:py-24 bg-white dark:bg-gray-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="space-y-16">
                        {detailedServices.map((category, idx) => (
                            <div key={idx}>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                                    {category.category}
                                </h2>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {category.services.map((service, serviceIdx) => (
                                        <div
                                            key={serviceIdx}
                                            className="p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-primary hover:shadow-xl transition-all duration-300"
                                        >
                                            <h3 className="text-2xl font-bold text-foreground mb-4">
                                                {service.title}
                                            </h3>
                                            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                                {service.description}
                                            </p>
                                            <ul className="space-y-3">
                                                {service.features.map((feature, featureIdx) => (
                                                    <li key={featureIdx} className="flex items-start">
                                                        <svg className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                        </svg>
                                                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <ProcessSection />

            {/* CTA Section */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-accent">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Let's Build Something Amazing Together
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Ready to discuss your project? Our team is here to help.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-4 bg-white text-primary rounded-lg font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
                    >
                        Get Started Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
