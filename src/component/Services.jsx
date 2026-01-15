import React, { useState, useEffect, useRef } from 'react';
import removeSlugs from '../util/txformat.js';
import headerdata from '../assets/Json/headerlayout.json';
import '../assets/services.css';
import { gsap } from 'gsap';

export default function Services(props) {
    const [services, setServices] = useState([]);
    const { service_name, isproduct } = props;
    const containerRef = useRef(null);
    const [toreplace, setToreplace] = useState({
        ["gst-services"]: "GST Services",
        ["tds-tcs-compliance"]: "TDS/TCS Compliance",
        ["msme-udyam-registration"]: "MSME/Udyam Registration",
        ["pan-tan-services"]: "PAN/TAN Services",
        ["trade-license-fssai"]: "Trade License/FSSAI",
        ["iso-certification"]: "ISO Certification",
        ["seo-services"]: "SEO Services"
    });

    useEffect(() => {
        if (!service_name || !isproduct) {
            return;
        }
        const service = headerdata['services'][isproduct]['items'].find(item => item.Title === service_name);
        if (service) {
            setServices(service);
        }
    }, [service_name, isproduct]);

    useEffect(() => {
        if (!services) return;
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ ease: "power3.out" });
            tl.from("h1", {
                opacity: 0,
                y: 20,
                duration: 1
            })
                .from(".service-content", {
                    opacity: 0,
                    y: 20,
                    duration: 1
                }, "-=0.8");
        }, containerRef);
        return () => ctx.revert();
    }, [services]);
    console.log(services?.Title);
    return (
        <>
            {
                service_name && service_name.length > 0 ? <section className='section sevcompbgr has-background-white'>
                    <div className='container'>
                        <div className='columns'>
                            <div className='column has-text-left' ref={containerRef}>
                                <h1 className='title is-2 has-text-weight-bold is-capitalized'>
                                    {
                                        removeSlugs(toreplace[services?.Title] ?? services?.Title)
                                    }
                                </h1>
                                <div className='service-content' dangerouslySetInnerHTML={{ __html: services?.summary }}></div>
                            </div>
                        </div>
                    </div>
                </section> : <></>
            }
        </>
    );
}