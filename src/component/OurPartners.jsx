import React from "react";
import "../assets/ourpartner.css";
import Marquee from "react-fast-marquee";
import airtelLogo from "../assets/logos/Airtel-Logo.png";
import bharatPetroleumLogo from "../assets/logos/Bharat-Petroleum-logo-tumb.png";
import flipkartLogo from "../assets/logos/Flipkart-logo-tumb.png";
import hindujaGroupLogo from "../assets/logos/Hinduja-Group-Logo-tumb.png";
import indigoLogo from "../assets/logos/IndiGo-Logo-tumb.png";
import licLogo from "../assets/logos/LIC-Life-Insurance-Corporation-of-India-Logo-tumb.png";
import liciousLogo from "../assets/logos/Licious-Logo-tumb.png";
import uemLogo from "../assets/logos/UEM-Logo-tumb.png";
import adaniPowerLogo from "../assets/logos/ADANIPOWER.png";
import eicherMotLogo from "../assets/logos/EICHERMOT.png";
import hindustanUnileverLogo from "../assets/logos/HINDUNILVR.png";

export default function OurPartners() {
    return (
        <div className="partners-section">
            <h2 className="partners-title">Trusted By Leading Companies</h2>
            <Marquee gradient={true} gradientWidth={50} speed={40} pauseOnHover={true}>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={airtelLogo} alt="airtel" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={bharatPetroleumLogo} alt="bharat petroleum" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={flipkartLogo} alt="flipkart" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={hindujaGroupLogo} alt="hinduja group" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={indigoLogo} alt="indigo" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={licLogo} alt="lic" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={liciousLogo} alt="licious" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={uemLogo} alt="uem" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={adaniPowerLogo} alt="adani power" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={eicherMotLogo} alt="eicher mot" />
                </div>
                <div className="partner-logo-wrapper">
                    <img className="partner-logo" src={hindustanUnileverLogo} alt="hindustan unilever" />
                </div>            
            </Marquee>
        </div>
    );
}