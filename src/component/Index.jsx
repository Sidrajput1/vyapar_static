import React from "react";
import HeroSection from "./HeroSection";
import ServiceSection from "./ServiceSection";
import AboutSection from "./AboutSection";
import CTASection from "./CTASection";
import OurPartners from "./OurPartners";
function Index() {
    return (
        <>
            <HeroSection />
            <OurPartners />
            <ServiceSection />
            <AboutSection />
            <CTASection />
        </>
    )
}
export default Index;