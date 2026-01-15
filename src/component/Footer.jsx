import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    const socialIcons = [Facebook, Twitter, Linkedin, Instagram];
    return (
        <footer className="footer-dark">
            <div className="container">
                <div className="columns">
                    {/* Brand */}
                    <div className="column is-4 has-text-left">
                        <h3
                            className="title is-4 mb-4"
                            style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-light)' }}
                        >
                            Vyapar<span style={{ color: 'var(--gold)' }}>Helpline</span>
                        </h3>
                        <p className="mb-4" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                            From registration to investor pitch, we simplify everything for your business journey.
                        </p>
                        <div className="is-flex">
                            {socialIcons.map((Icon, index) => (
                                <Link to={'#'} key={index} className="social-icon">
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="column is-2 is-offset-1 has-text-left">
                        <h4 className="title is-6 mb-4" style={{ color: 'var(--text-light)' }}>
                            Quick Links
                        </h4>
                        {
                            Object.entries({
                                'About Us': '/about',
                                'Services': '#',
                                'Blog': '/blog',
                                'Career': '/career',
                                'Contact': '/contact'
                            })
                                .map(([item, link]) => (
                                    <Link to={link} key={item} className="is-block mb-2">{item}</Link>
                                ))
                        }
                    </div>

                    {/* Services */}
                    <div className="column is-2 has-text-left">
                        <h4 className="title is-6 mb-4" style={{ color: 'var(--text-light)' }}>
                            Services
                        </h4>
                        {
                            ['prarambh', 'nirmana', 'suraksha', 'utkarsh', 'pratibha'].map((link) => (
                                <Link to={"/services/" + link} key={link} className="is-block mb-2 is-capitalized">{link}</Link>
                            ))
                        }
                    </div>

                    {/* Contact */}
                    <div className="column is-3 has-text-left">
                        <h4 className="title is-6 mb-4" style={{ color: 'var(--text-light)' }}>
                            Contact Us
                        </h4>
                        <p className="mb-2" style={{ color: 'var(--text-muted)' }}>
                            SWARNIKA GLOBAL E-TAX INDIA PVT LTD
                            ,928 RAMJEECHAK GANDHI GALI PATNA BIHAR 800018
                        </p>
                        <p className="mb-2" style={{ color: 'var(--text-muted)' }}>
                            +918092998868
                        </p>
                        <p style={{ color: 'var(--text-muted)' }}>
                            info.irahul@gmail.com
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-divider">
                    <div className="columns is-vcentered">
                        <div className="column has-text-left">
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                © 2024 Vyparhelpline. All rights reserved.
                            </p>
                        </div>
                        <div className="column has-text-right">
                            <a className="mr-4" style={{ fontSize: '0.875rem' }}>Privacy Policy</a>
                            <a style={{ fontSize: '0.875rem' }}>Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
