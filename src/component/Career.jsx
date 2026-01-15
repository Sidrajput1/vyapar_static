import React, { useEffect, useState } from 'react';
import { Bookmark, Handshake, Link as LinkIcon, MapPin, MousePointerClick } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import '../assets/career.css';

export default function Career({ toggleResumeForm }) {
    const Cardcmp = (props) => {
        const { title, description, location } = props;
        return (
            <>
                <div className={`card mb-2 p-2 career-module`}>
                    {/* Header with salary and bookmark */}
                    <header className="card-header career-module-border is-shadowless">
                        <p className="card-header-title is-size-6 has-text-white pr-0 ">
                            {title}
                        </p>
                        <a href="#" className="card-header-icon pr-4" aria-label="save job">
                            <span className="icon has-text-white">
                                <Bookmark title='Save Job' style={{ fill: 'white' }} />
                            </span>
                        </a>
                    </header>
                    {/* Main content with title */}
                    <div className="card-content px-4 py-2 is-flex-grow-1">
                        <div className="content has-text-justified">
                            <p className="is-size-6 has-text-weight-semibold has-text-white">
                                {description}
                            </p>
                        </div>
                    </div>
                    {/* Footer with Google logo and View button */}
                    <footer className="card-footer mt-auto">
                        <div className="card-footer-item" style={{ flexGrow: 1 }}>
                            <div className="media" style={{ width: '100%' }}>
                                <div className="media-left m-0 has-text-white">
                                    <MapPin />
                                </div>
                                <div className="media-content">
                                    <p className="title is-size-6 has-text-white mb-0">{location}</p>
                                </div>
                            </div>
                        </div>
                        <div className="card-footer-item is-justify-content-end" style={{ flexGrow: 0 }}>
                            <Link to="#" title='Apply Now' onClick={toggleResumeForm} style={{ width: '50px', height: '50px' }} className="button is-round has-text-white">
                                <MousePointerClick />
                            </Link>
                        </div>
                    </footer>
                </div >
            </>
        );
    }
    useEffect(() => {
        gsap.from('.career-module', {
            opacity: 0,
            y: 20,
            delay: 1,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });
        document.scrollingElement.scrollTop = 0;
    }, []);
    return (
        <>
            <section style={{ backgroundColor: "#D9E2ED" }} className='section'>
                <div className='container is-flex is-align-items-center is-flex-wrap-wrap is-justify-content-center is-mobile'>
                    <Cardcmp title="Business Development Manager" description="Drive the changes that propel businesses forward. We are looking for an individual to challenge assumptions and lead our India-Russia trade corridor expansion." location="Full-Time · Remote" />
                    <Cardcmp title="Sales Representative" description="We are looking for an individual to challenge assumptions and lead our India-Russia trade corridor expansion." location="Full-Time · Remote" />
                    <Cardcmp title="ASK Operator" description="Applications invited for ASK Operator at CSC to manage Aadhaar enrollment & update services." location="Full-Time · Remote" />
                </div>
            </section>
        </>
    )
}
