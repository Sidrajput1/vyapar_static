import React, { useEffect, useState } from 'react';
import headerdata from '../assets/Json/headerlayout.json';
import removeSlugs from '../util/txformat.js';
import '../assets/headerlayout.css';

export default function HeaderLayout({ hasitem, service_name, isproduct, blogname }) {
    const [hleaderdata, setHleaderdata] = useState([]);
    useEffect(() => {
        setHleaderdata(headerdata[hasitem] ?? '');
    }, [hasitem, service_name, isproduct]);
    return (
        <>
            <section className="hero is-fullht hero-gradient">
                {/* 3D Background Logo */}
                <div className="logo-3d">VH</div>
                {/* Gold Accent Dot */}
                <div className="gold-dot animate-float" />
                <div className="hero-body p-0" style={{ position: 'relative', zIndex: 1 }}>
                    <div id='headerLayout' className="container">
                        <div className="columns is-vcentered">
                            <div className="column is-7 has-text-left">
                                <p
                                    className="is-uppercase has-text-weight-semibold is-size-7 mb-4 animate-fade-in-up delay-2"
                                    style={{ letterSpacing: '3px', color: 'var(--gold)', opacity: 0 }}
                                >
                                    {hasitem}
                                </p>
                                <h1
                                    className="title is-1 is-uppercase has-text-weight-bold mb-5 animate-fade-in-up delay-4"
                                    style={{
                                        fontFamily: 'var(--font-heading)',
                                        color: 'var(--text-light)',
                                        lineHeight: 1.1,
                                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                        opacity: 0
                                    }}
                                >
                                    {
                                        hleaderdata?.Title ? hleaderdata?.Title : isproduct ? isproduct : blogname ? removeSlugs(blogname) : hasitem
                                    }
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
                                    {
                                        hleaderdata?.tagline ? hleaderdata?.tagline : hleaderdata[isproduct]?.tagline ? hleaderdata[isproduct]?.tagline : null
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}