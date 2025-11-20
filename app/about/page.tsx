import ProcessSection from '@/components/ProcessSection';
import Link from 'next/link';

export default function AboutPage() {
    const values = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            title: "Excellence",
            description: "We pursue excellence in every project, delivering solutions that exceed expectations and set new standards."
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: "Innovation",
            description: "We embrace cutting-edge technologies and innovative approaches to solve complex business challenges."
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            ),
            title: "Integrity",
            description: "We build trust through transparency, honesty, and ethical practices in all our business relationships."
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            title: "Partnership",
            description: "We view our clients as partners, working collaboratively to achieve shared success and long-term growth."
        }
    ];

    const stats = [
        { number: "10+", label: "Years Experience" },
        { number: "200+", label: "Projects Delivered" },
        { number: "50+", label: "Enterprise Clients" },
        { number: "99%", label: "Client Satisfaction" }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-white via-teal-50/30 to-emerald-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                        About <span className="gradient-text">Vista Primora</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Pioneering digital transformation in Indonesia through innovative technology
                        solutions and unwavering commitment to excellence.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-16 md:py-24 bg-white dark:bg-gray-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Our Story
                            </h2>
                            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                <p>
                                    Founded in 2014, PT. Vista Primora Nusantara emerged from a vision to bridge
                                    the gap between cutting-edge technology and Indonesian businesses. What started
                                    as a small team of passionate developers has grown into a leading software
                                    development and IT solutions provider.
                                </p>
                                <p>
                                    Over the past decade, we've had the privilege of partnering with over 50
                                    enterprise clients across diverse industries—from finance and healthcare to
                                    manufacturing and retail. Each project has strengthened our expertise and
                                    deepened our understanding of what it takes to deliver transformative digital
                                    solutions.
                                </p>
                                <p>
                                    Today, we stand as a trusted technology partner, known for our technical
                                    excellence, innovative approach, and unwavering commitment to client success.
                                    Our team of 40+ skilled professionals continues to push boundaries, embracing
                                    new technologies and methodologies to stay ahead in the ever-evolving digital
                                    landscape.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl flex items-center justify-center">
                                <div className="text-center">
                                    <svg className="w-32 h-32 text-primary/40 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium">Building the Future</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-gray-600 dark:text-gray-400 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-16 md:py-24 bg-white dark:bg-gray-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl border border-primary/20">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h3 className="text-3xl font-bold text-foreground mb-4">Our Vision</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                To be Indonesia's most trusted technology partner, recognized for driving digital
                                transformation and empowering businesses to thrive in the digital age through
                                innovative, scalable, and sustainable solutions.
                            </p>
                        </div>

                        <div className="p-8 md:p-12 bg-gradient-to-br from-accent/5 to-primary/5 rounded-3xl border border-accent/20">
                            <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-3xl font-bold text-foreground mb-4">Our Mission</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                To deliver world-class software development and IT solutions that solve real
                                business challenges, exceed client expectations, and create lasting value through
                                technical excellence, innovation, and collaborative partnership.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                            Our <span className="gradient-text">Values</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                            The principles that guide everything we do and shape our culture.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="p-8 bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-primary hover:shadow-xl transition-all duration-300"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white mb-6">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {value.description}
                                </p>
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
                        Join Us on Your Digital Journey
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Let's work together to transform your vision into reality.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-4 bg-white text-primary rounded-lg font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
                    >
                        Start a Conversation
                    </Link>
                </div>
            </section>
        </div>
    );
}
