import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronDown } from 'lucide-react';
import Ismobiledev from '../util/mobileCheck.js';
import gsap from 'gsap';
import logo from '../assets/vypar-helplinelogo.png';
import '../assets/navbar.css';

const Navbar = () => {
    const [isActive, setIsActive] = useState(false);
    const [servMenu, SetservMenu] = useState(false);
    // handle for mobile device 
    let isMobile = Ismobiledev();
    const activeToggle = () => {
        setIsActive(!isActive);
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ ease: "power3.out" });
            tl.from(' li', {
                opacity: 0,
                y: 20,
                duration: 1,
                stagger: 0.2
            })
        }, '#serviceSub')
        return () => ctx.revert();
    }, [servMenu]);
    return (
        <nav className="navbar is-fixed-top is-transparent py-4" role="navigation" aria-label="main navigation">
            <div className="container">
                <div className="navbar-brand">
                    <Link className="navbar-item" to="/">
                        <img style={{ width: '64px', height: '64px' }} src={logo} alt="Logo" />
                        <span className="is-size-4 has-text-weight-bold " style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                            Vyapar<span style={{ color: 'hsl(var(--primary))' }}>Helpline</span>
                        </span>
                    </Link>
                    <Link
                        role="button"
                        className={`navbar-burger ${isActive ? 'is-active' : ''}`}
                        aria-label="menu"
                        aria-expanded="false"
                        onClick={() => setIsActive(!isActive)}
                        style={{ color: 'hsl(var(--foreground))' }}
                    >
                        <span aria-hidden="true"></span>
                        <span aria-hidden="true"></span>
                        <span aria-hidden="true"></span>
                        <span aria-hidden="true"></span>
                    </Link>
                </div>
                <div className={`navbar-menu ${isActive ? 'is-active' : ''}`} style={{ background: isActive ? 'hsl(var(--background))' : 'transparent' }}>
                    <div className="navbar-end">
                        <Link onClick={activeToggle} to="/" className="navbar-item is-size-6">Home</Link>
                        <Link onClick={activeToggle} to="/about" className="navbar-item is-size-6">About Us</Link>
                        {/*  */}
                        <div style={{ display: 'flex', alignItems: 'center' }} className="dropdown is-hidden-mobile is-hoverable">
                            <div className="dropdown-trigger">
                                <Link to="#" className="navbar-item is-size-6" aria-haspopup="true" aria-controls="dropdown-menu3">
                                    <span>Services</span>
                                    <span className="icon is-small">
                                        <ChevronDown />
                                    </span>
                                </Link>
                            </div>
                            <div className="dropdown-menu" id="dropdown-menu3" role="menu">
                                <div className="is-drpdwn dropdown-content">
                                    <div className={`columns ${isMobile ? ' ' : ' is-multiline is-variable is-5'}`}>
                                        <div className="column has-text-centered is-one-fifth-desktop pt-6 is-half-tablet">
                                            <h3 className="title is-5 service-title">
                                                <Link to="/services/prarambh">PRARAMBH</Link>
                                            </h3>
                                            <ul className="service-list">
                                                <li><Link to="/services/prarambh/income-tax-return"><ChevronRight /> Income Tax Return (ITR) Filing</Link></li>
                                                <li><Link to="/services/prarambh/gst-services"><ChevronRight /> GST Services</Link></li>
                                                <li><Link to="/services/prarambh/tds-tcs-compliance"><ChevronRight /> TDS & TCS Compliance</Link></li>
                                                <li><Link to="/services/prarambh/income-tax-advisory"><ChevronRight /> Income Tax Advisory</Link></li>
                                                <li><Link to="/services/prarambh/tax-audit-support"><ChevronRight /> Tax Audit Support</Link></li>
                                            </ul>
                                        </div>

                                        <div className="column has-text-centered is-one-fifth-desktop pt-6 is-half-tablet">
                                            <h3 className="title is-5 service-title">
                                                <Link to="/services/nirmana">NIRMANA</Link>
                                            </h3>
                                            <ul className="service-list">
                                                <li><Link to="/services/nirmana/company-incorporation"><ChevronRight /> Company Incorporation</Link></li>
                                                <li><Link to="/services/nirmana/msme-udyam-registration"><ChevronRight /> MSME/Udyam Registration</Link></li>
                                                <li><Link to="/services/nirmana/pan-tan-services"><ChevronRight /> PAN & TAN Services</Link></li>
                                                <li><Link to="/services/nirmana/trade-license-fssai"><ChevronRight /> Trade License & FSSAI</Link></li>
                                                <li><Link to="/services/nirmana/import-export-code"><ChevronRight /> Import Export Code (IEC)</Link></li>
                                            </ul>
                                        </div>

                                        <div className="column has-text-centered is-one-fifth-desktop pt-6 is-half-tablet">
                                            <h3 className="title is-5 service-title">
                                                <Link to="/services/suraksha">SURAKSHA</Link>
                                            </h3>
                                            <ul className="service-list">
                                                <li><Link to="/services/suraksha/trademark-registration"><ChevronRight /> Trademark Registration</Link></li>
                                                <li><Link to="/services/suraksha/copyright-services"><ChevronRight /> Copyright Services</Link></li>
                                                <li><Link to="/services/suraksha/iso-certification"><ChevronRight /> ISO Certification</Link></li>
                                            </ul>
                                        </div>

                                        <div className="column has-text-centered is-one-fifth-desktop pt-6 is-half-tablet">
                                            <h3 className="title is-5 service-title">
                                                <Link to="/services/utkarsh">UTKARSH</Link>
                                            </h3>
                                            <ul className="service-list">
                                                <li><Link to="/services/utkarsh/accounting-bookkeeping"><ChevronRight /> Accounting & Bookkeeping</Link></li>
                                                <li><Link to="/services/utkarsh/project-reports"><ChevronRight /> Project Reports</Link></li>
                                                <li><Link to="/services/utkarsh/digital-signature-certificate"><ChevronRight /> Digital Signature Certificate (DSC)</Link></li>
                                                <li><Link to="/services/utkarsh/investment-consultancy"><ChevronRight /> Investment Consultancy</Link></li>
                                            </ul>
                                        </div>

                                        <div className="column has-text-centered is-one-fifth-desktop pt-6 is-half-tablet">
                                            <h3 className="title is-5 service-title">
                                                <Link to="/services/pratibha">PRATIBHA</Link>
                                            </h3>
                                            <ul className="service-list">
                                                <li><Link to="/services/pratibha/web-development"><ChevronRight /> Web Development</Link></li>
                                                <li><Link to="/services/pratibha/digital-marketing"><ChevronRight /> Digital Marketing</Link></li>
                                                <li><Link to="/services/pratibha/seo-services"><ChevronRight /> SEO Services</Link></li>
                                                <li><Link to="/services/pratibha/social-media-marketing"><ChevronRight /> Social Media Marketing</Link></li>
                                                <li><Link to="/services/pratibha/custom-software"><ChevronRight /> Custom Software</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Link to={'#'} onClick={() => SetservMenu(!servMenu)} className='navbar-item is-flex is-hidden-desktop  is-align-items-center is-size-6'>Services <ChevronDown /></Link>
                        <div className={`navbar-item ${servMenu ? ' is-active' : ' is-hidden'} is-hidden-desktop`}>
                            <ul id='serviceSub'>
                                <li><Link onClick={activeToggle} to={'/services/prarambh'}>Prarambh </Link><ChevronRight /></li>
                                <li><Link onClick={activeToggle} to={'/services/nirmana'}>Nirmana </Link><ChevronRight /></li>
                                <li><Link onClick={activeToggle} to={'/services/suraksha'}>Suraksha </Link><ChevronRight /></li>
                                <li><Link onClick={activeToggle} to={'/services/utkarsh'}>Utkarsh </Link><ChevronRight /></li>
                                <li><Link onClick={activeToggle} to={'/services/pratibha'}>Pratibha </Link><ChevronRight /></li>
                            </ul>
                        </div>
                        {/*  */}
                        <Link onClick={activeToggle} to="#" className="navbar-item is-size-6">Blog</Link>
                        <Link onClick={activeToggle} to="/career" className="navbar-item is-size-6">Career</Link>
                        <Link onClick={activeToggle} className="navbar-item is-size-6">Login</Link>
                        <div className="navbar-item">
                            <div className="buttons">
                                <Link onClick={activeToggle} to="/contact" className="button is-primary is-rounded px-5">
                                    <strong>Contact Us</strong>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;