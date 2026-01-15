import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTASection = () => {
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
        <section ref={sectionRef} className="section section-dark" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
            <div className="container">
                <div className="reveal cta-card">
                    <div className="columns is-vcentered" style={{ position: 'relative', zIndex: 1 }}>
                        <div className="column is-7 has-text-left">
                            <p
                                className="is-uppercase has-text-weight-semibold is-size-7 mb-3"
                                style={{ letterSpacing: '3px', color: 'var(--gold)' }}
                            >
                                Grow With Us
                            </p>
                            <h2
                                className="title is-2 mb-4"
                                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-light)' }}
                            >
                                Connect with an Expert
                            </h2>
                            <p className="mb-5" style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
                                Ready to take your business to the next level? Our team of experts is here
                                to guide you through every step of your entrepreneurial journey.
                            </p>

                            <div className="buttons">
                                <Link to={'/contact'} className="button is-primary is-medium is-rounded px-5">
                                    <span>Consult Now</span>
                                    <span className="icon ml-2">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </Link>
                            </div>
                        </div>

                        <div className="column is-4 is-offset-1">
                            <div className="contact-box">
                                <div className="is-flex is-align-items-center mb-4">
                                    <div className="contact-icon-box">
                                        <Phone size={22} />
                                    </div>
                                    <div>
                                        <p className="is-size-7 has-text-left" style={{ color: 'var(--text-muted)' }}>Call us</p>
                                        <p className="has-text-weight-semibold" style={{ color: 'var(--text-light)' }}>
                                            +918092998868
                                        </p>
                                    </div>
                                </div>

                                <div className="is-flex is-align-items-center">
                                    <div className="contact-icon-box">
                                        <Mail size={22} />
                                    </div>
                                    <div>
                                        <p className="is-size-7 has-text-left" style={{ color: 'var(--text-muted)' }}>Email us</p>
                                        <p className="has-text-weight-semibold" style={{ color: 'var(--text-light)' }}>
                                            info.irahul@gmail.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;