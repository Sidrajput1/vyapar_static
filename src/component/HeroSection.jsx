import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import '../assets/herosection.css';

const HeroSection = () => {
    return (
        <section className="hero is-fullheight hero-gradient">
            {/* 3D Background Logo */}
            <div className="logo-3d">VH</div>
            {/* Gold Accent Dot */}
            <div className="gold-dot animate-float" />
            <div id='heresec' className="hero-body p-0" style={{ position: 'relative', zIndex: 1 }}>
                <div className="container">
                    <div className="columns is-vcentered">
                        <div className="column is-7 has-text-left">
                            {/* Tagline */}
                            <p
                                className="is-uppercase has-text-weight-semibold is-size-7 mb-4 animate-fade-in-up delay-2"
                                style={{ letterSpacing: '3px', color: 'var(--gold)', opacity: 0 }}
                            >
                                Hamesha Grow Karo
                            </p>
                            {/* Main Heading */}
                            <h1
                                className="title is-1 has-text-weight-bold mb-5 animate-fade-in-up delay-4"
                                style={{
                                    fontFamily: 'var(--font-heading)',
                                    color: 'var(--text-light)',
                                    lineHeight: 1.1,
                                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                    opacity: 0
                                }}
                            >
                                Committed to Growth and Essential Business Services
                                {/* <span className="text-gradient-gold">.</span> */}
                            </h1>

                            {/* Subtitle */}
                            <p
                                className="subtitle is-5 mb-6 animate-fade-in-up delay-6"
                                style={{
                                    color: 'var(--text-muted)',
                                    lineHeight: 1.7,
                                    maxWidth: '540px',
                                    opacity: 0
                                }}
                            >
                                From registration to investor pitch, we simplify everything.
                                We serve entrepreneurs at every stage – from launching startups to scaling established businesses.
                            </p>

                            {/* CTA Buttons */}
                            <div className="buttons animate-fade-in-up delay-8" style={{ opacity: 0 }}>
                                <Link to={"/contact"} className="button is-primary is-medium is-rounded px-5">
                                    <span>Grow with us</span>
                                    <span className="icon ml-2">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </Link>
                                <a className="button is-medium is-rounded is-outlined is-light px-5">
                                    <span className="icon mr-2">
                                        <Play size={16} />
                                    </span>
                                    <span>Introduction</span>
                                </a>
                            </div>

                            {/* Stats Badge */}
                            <div className="mt-6 animate-fade-in-up delay-10" style={{ opacity: 0 }}>
                                <div
                                    className="is-inline-flex is-align-items-center px-5 py-3"
                                    style={{
                                        background: 'var(--gradient-gold)',
                                        borderRadius: '12px',
                                        boxShadow: 'var(--shadow-glow)'
                                    }}
                                >
                                    <span
                                        className="has-text-weight-bold is-size-3 mr-3"
                                        style={{ color: 'var(--navy-deep)', fontFamily: 'var(--font-heading)' }}
                                    >
                                        40+
                                    </span>
                                    <span className="is-size-6" style={{ color: 'var(--navy-deep)' }}>
                                        Years Combined<br />Experience
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
