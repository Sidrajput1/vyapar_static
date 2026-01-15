import { CheckCircle } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { IndianRupee } from 'lucide-react';

const features = [
    'Business Incorporation & Registration',
    'Seed Funding & Loan Assistance',
    'Startup India & MSME Certification',
    'Business Growth Strategy',
];

const stats = [
    { number: '500+', label: 'Startups Served' },
    { number: '50Cr+', label: 'Funding Facilitated' },
    { number: '98%', label: 'Client Satisfaction' },
];

const AboutSection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.reveal');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="section section-gradient" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
            <div className="container">
                <div className="columns is-vcentered">
                    {/* Left Content */}
                    <div className="column is-6 has-text-left">
                        <div className="reveal">
                            <p
                                className="is-uppercase has-text-weight-semibold is-size-7 mb-3"
                                style={{ letterSpacing: '3px', color: 'var(--gold)' }}
                            >
                                We are an Patna based consultancy
                            </p>
                            <h2
                                className="title is-2 mb-5"
                                style={{
                                    fontFamily: 'var(--font-heading)',
                                    color: 'var(--text-light)',
                                    lineHeight: 1.2
                                }}
                            >
                                Committed to Growth and Essential Business Services
                            </h2>
                            <p className="mb-5" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                                From launching startups to scaling established businesses, we serve entrepreneurs
                                at every stage. Our experienced team provides comprehensive solutions tailored
                                to your business needs.
                            </p>

                            {/* Features List */}
                            <div className="mb-5">
                                {features.map((feature) => (
                                    <div key={feature} className="is-flex is-align-items-center mb-3">
                                        <CheckCircle
                                            size={20}
                                            style={{ color: 'var(--gold)', marginRight: '12px', flexShrink: 0 }}
                                        />
                                        <span style={{ color: 'var(--text-light)' }}>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <a className="button is-primary is-medium is-rounded px-5">
                                Learn More About Us
                            </a>
                        </div>
                    </div>

                    {/* Right Stats */}
                    <div className="column is-5 is-offset-1">
                        <div className="reveal stats-card" style={{ transitionDelay: '0.2s' }}>
                            {stats.map((stat, index) => (
                                <div
                                    key={stat.label}
                                    className={`has-text-centered ${index !== stats.length - 1 ? 'stats-divider' : ''}`}
                                >
                                    <p className="stat-number p-4"><IndianRupee />{stat.number}</p>
                                    <p style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;