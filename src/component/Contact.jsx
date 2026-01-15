import React, { useEffect, useState, useRef } from "react";
import '../assets/contactus.css';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
    return (
        <>
            <section style={{ height: "50vh" }} className="section has-background-white">
                <div className="container p-5">
                    <div className="columns">
                        <div className="column is-7 has-text-left pr-0 pl-0 ">
                            <h1 className="title is-4 has-text-weight-bold barlow">Our Office:</h1>
                            <p className="pl-6 pt-6">
                                <ul className="contactus-sum">
                                    <li className="mb-4 has-text-weight-bold barlow">
                                        <MapPin />
                                        <span className="title is-5">SWARNIKA GLOBAL E-TAX INDIA PVT LTD,<br />928 RAMJEECHAK GANDHI GALI <br /> PATNA BIHAR 800018</span>
                                    </li>
                                    <li className="mb-4 has-text-weight-bold barlow">
                                        <Mail />
                                        <a className="title has-text-weight-bold barlow" href="mailto:info.irahul@gmail.com">info.irahul@gmail.com</a>
                                    </li>
                                    <li className="mb-4 has-text-weight-bold barlow">
                                        <Phone />
                                        <a className="title has-text-weight-bold barlow" href="tel:+919274309475">+919274309475</a>
                                    </li>
                                </ul>
                            </p>
                        </div>
                        <div style={{ borderLeft: '1px solid grey' }} className="column has-text-left pr-0 pl-4 ">
                            <h1 className="title is-4 has-text-weight-bold barlow">General Inquiries:</h1>
                            <p className="pl-6 pt-6">
                                <ul className="contactus-sum">
                                    <li className="mb-4 has-text-weight-bold barlow">
                                        <Mail />
                                        <a className="title has-text-weight-bold barlow" href="mailto:info.irahul@gmail.com">info.irahul@gmail.com</a>
                                    </li>
                                    <li className="mb-4 has-text-weight-bold barlow">
                                        <Phone />
                                        <a className="title has-text-weight-bold barlow" href="tel:+919934092333">+919934092333</a>
                                    </li>
                                </ul>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}