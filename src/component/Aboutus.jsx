import React, { useState, useEffect } from 'react';
import Ismobiledev from '../util/mobileCheck.js';
import '../assets/aboutus.css';
import consultancy_about from '../assets/consultancy-about.png';
import aboutus_wwd_img from '../assets/aboutus-wwd-img.jpg';
export default function Aboutus() {
    let isMobile = Ismobiledev();
    return (
        <>
            <section className='section has-background-white'>
                <div className='container'>
                    <div className={`columns ${isMobile ? 'is-flex is-flex-direction-column-reverse' : ''}`}>
                        <div className='column is-6 has-text-left'>
                            <h1 className='title is-1 has-text-weight-bold'>Our Story</h1>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                Established in 1988, our firm has grown into a trusted name in financial, tax, and advisory services. From the very beginning, we have focused on delivering cost-effective, reliable, and client-centric solutions that help individuals, businesses, and institutions manage risk, streamline compliance, and achieve sustainable growth.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                We specialize in a wide range of services including taxation, accounting, claims advisory, audit support, and business analytics. Whether it is a simple filing requirement or a complex financial challenge, our team is equipped to provide clear guidance and practical solutions.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                Our clients span across industries — from insurers, corporates, and law firms to entrepreneurs, SMEs, and professionals. Each relationship is built on trust, transparency, and a commitment to long-term success.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                Over the years, we have expanded our expertise and reach, strengthening our team and enhancing our service portfolio to meet the evolving needs of the market. Today, we stand as a partner of choice for those seeking dependable advisory and financial management support.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified is-p-shdw'>
                                At the heart of our work is a simple promise: your success is our priority.
                            </p>
                        </div>
                        <div className='column'>
                            <img className='aboutus-img' src={consultancy_about} alt="our story" />
                        </div>
                    </div>
                </div>
            </section>
            <section className='section has-background-white'>
                <div className='container'>
                    <div className='columns'>
                        <div className='column has-text-left'>
                            <img className='aboutus-img-wwd' src={aboutus_wwd_img} alt="what we do" />
                        </div>
                        <div className='column is-6 has-text-left'>
                            <h1 className='title is-1 has-text-weight-bold'>What We Do</h1>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                <strong>Income Tax Services:</strong> Accurate and timely income tax return (ITR) filing and expert consultation.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                <strong>GST Solutions:</strong> Comprehensive GST registration, return filing, migration procedures, and refund consultancy.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                <strong>Corporate Compliance:</strong> Assistance with company registration (ROC), Public Limited Company setup, and MSME registration.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                                <strong>Audit & Assurance:</strong> Professional tax audits and preparation of projected balance sheets and project reports.
                            </p>
                            <p className='is-5 is-22px is-p barlow has-text-justified is-p-shdw'>
                                <strong>Business Advisory:</strong> Strategic guidance on trademarks, digital signatures, ISO certification, and copyright.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}