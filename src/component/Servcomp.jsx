import React, { useEffect, useState, useRef } from 'react';
import headerdata from '../assets/Json/headerlayout.json';
import { ArrowRight as ArrowBigRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import debounce from 'debounce';
import gsap from 'gsap';
import removeSlugs from '../util/txformat.js';
import '../assets/servcomps.css';

const Servcomp = (props) => {
    const { iproduct } = props;
    const [product, setProduct] = useState([]);
    const containerRef = useRef(null);

    const [toreplace, setToreplace] = useState({
        ["gst-services"]: "GST Services",
        ["tds-tcs-compliance"]: "TDS/TCS Compliance",
        ["msme-udyam-registration"]: "MSME/Udyam Registration",
        ["pan-tan-services"]: "PAN/TAN Services",
        ["trade-license-fssai"]: "Trade License/FSSAI",
        ["iso-certification"]: "ISO Certification",
        ["seo-services"]: "SEO Services"
    });//replace short form chars to capital chars

    useEffect(() => {
        if (!iproduct) { return; }
        document.scrollingElement.scrollTop = 0;
        setProduct([]);//remove any visible previous products
        const prddebounce = debounce(() => {
            setProduct(headerdata['services'][iproduct]);
        }, 500);
        prddebounce();
        return () => {
            prddebounce.clear();
        };
    }, [headerdata, iproduct]);

    useEffect(() => {
        if (!iproduct) { return; }
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ ease: "power3.out" });
            tl.from("h1", {
                opacity: 0,
                y: 20,
                duration: 1,
                delay: 0.8,
            })
                .fromTo(".service-comps li", {
                    opacity: 0,
                    y: 20,
                }, {
                    stagger: 0.5,
                    opacity: 1,
                    y: 0,
                    duration: 1
                }, "-=0.8");
        }, containerRef);//ul element animation services mobile
        return () => ctx.revert();//remove apply 
    }, [iproduct, product]);

    return (
        <>
            <section className='section has-background-white'>
                <div ref={containerRef} className='container has-text-left'>
                    <h1 className='title barlow is-2 has-text-weight-bold is-capitalized'>
                        {
                            product['subtitle']
                        }
                    </h1>
                    <div className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                        <ul className='service-comps'>
                            {
                                product['items']?.length > 0 ? product['items'].map((item, index) => {
                                    return <li key={index}>
                                        <Link to={`/services/${iproduct}/${item?.Title}`}>
                                            {
                                                removeSlugs(toreplace[item?.Title] ? toreplace[item?.Title] : item?.Title)
                                            }
                                        </Link>
                                        <span className='p-4'>
                                            <ArrowBigRight />
                                        </span>
                                    </li>
                                }) : <></>
                            }
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
};
export default Servcomp;