import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, FileCheck, TrendingUp, Shield, Wallet, Palette } from 'lucide-react';
import headerdata from '../assets/Json/headerlayout.json';
import debounce from 'debounce';

const iconMap = {
    Building2,
    FileCheck,
    TrendingUp,
    Shield,
    Wallet,
    Palette
};

const ServicesSection = () => {
    const sectionRef = useRef(null);
    const [services, Setservices] = useState({});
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
    }, [services]);

    useEffect(() => {
        const servicesdebounce = debounce(() => {
            const servicesData = headerdata['services'];
            Setservices(servicesData);
        }, 500);
        servicesdebounce();
        return () => {
            servicesdebounce.clear();//clear is used in debounce whereas cancel is used in loadash
        };
    }, []);

    return (
        <section ref={sectionRef} className="section section-dark" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
            <div className="container">
                {/* Section Header */}
                <div className="has-text-centered mb-6 reveal">
                    <p
                        className="is-uppercase has-text-weight-semibold is-size-7 mb-3"
                        style={{ letterSpacing: '3px', color: 'var(--gold)' }}
                    >
                        Our Solutions
                    </p>
                    <h2
                        className="title is-2 text-gradient-gold mb-4"
                        style={{ fontFamily: 'var(--font-heading)' }}
                    >
                        Business Solutions for Startups & MSMEs
                    </h2>
                    <p
                        className="subtitle is-5"
                        style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}
                    >
                        Click on one of our services for more details
                    </p>
                </div>

                {/* Services Grid */}
                <div className="columns is-multiline is-justify-content-center">
                    {
                        services && Object?.keys(services)?.length > 0 ? Object?.keys(services)?.map((service, index) => {
                            const IconComponent = iconMap[services[service]?.icon];
                            return (
                                <div key={index} className="column is-4 has-text-left">
                                    <div
                                        className="service-card reveal"
                                        style={{ transitionDelay: `${index * 0.1}s` }}
                                    >
                                        {IconComponent && (
                                            <div className="service-card-icon">
                                                <IconComponent />
                                            </div>
                                        )}
                                        <h3
                                            className="title is-5 mb-1 is-uppercase"
                                            style={{ color: 'var(--text-light)', fontFamily: 'var(--font-heading)' }}
                                        >
                                           <Link className="has-text-light" to={`/services/${service}`}>{service}</Link>
                                        </h3>
                                        <p
                                            className="is-size-7 has-text-weight-semibold mb-3"
                                            style={{ color: 'var(--gold)' }}
                                        >
                                            {services[service]?.subtitle}
                                        </p>
                                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                                            {services[service]?.tagline}
                                        </p>
                                    </div>
                                </div>
                            );
                        }) : null
                    }
                </div>

                {/* CTA */}
                <div className="has-text-centered mt-6 reveal">
                    <a className="button is-primary is-medium is-rounded px-5">
                        <span>Explore All Services</span>
                    </a>
                </div>
            </div >
        </section >
    );
};

export default ServicesSection;