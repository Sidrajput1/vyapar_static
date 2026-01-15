import React, { useState, useEffect } from "react";
import Navbar from "./component/Navbar";
import './assets/layout.css';
import './assets/index.css';
import Index from "./component/Index";
import Footer from "./component/Footer";
import About from "./component/Aboutus.jsx";
import HeaderLayout from "./component/HeaderLayout";
import Services from "./component/Services.jsx";
import Career from "./component/Career";
import Resumeform from "./component/Resumeform.jsx";
import Blog from "./component/Blog.jsx";
import Contact from "./component/Contact.jsx";
import Servcomp from "./component/Servcomp.jsx";
import Adminpostedit from "./Adpostedit.jsx";

function Layout({ hasitem, service_name, isproduct, blog_name }) {
    const [isopen, setIsOpen] = useState(false);
    const toggleResumeForms = () => {
        setIsOpen(!isopen);
    };
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            toggleResumeForms();
        }
    };

    useEffect(() => {
        if (!hasitem) {
            return;
        }
        document.scrollingElement.scrollTop = 0;
    }, [hasitem]);
    return (
        <>
            <Navbar />
            {
                hasitem !== 'index' && <HeaderLayout hasitem={hasitem} blogname={blog_name ?? ''} service_name={service_name ?? ''} isproduct={isproduct ?? ''} />
            }
            {
                hasitem === 'index' && <Index />
            }
            {
                hasitem === 'about' && <About />
            }
            {
                hasitem === 'contact' && <Contact />
            }
            {
                hasitem === 'services' && <Services service_name={service_name} isproduct={isproduct} />
            }
            {
                hasitem === 'career' && <Career toggleResumeForm={toggleResumeForms} />
            }
            {
                hasitem === 'blog' && <Blog blog_name={blog_name} />
            }
            {
                (hasitem === 'services' && isproduct && !service_name) ? <Servcomp iproduct={isproduct} /> : <></>
            }
            {
                hasitem === 'addpost' && <Adminpostedit />
            }
            <Footer />
            {
                isopen ? <div onClick={handleOverlayClick} className={isopen ? " is-overlay" : " is-hidden"}>
                    <Resumeform toggleResumeForm={toggleResumeForms} />
                </div> : <></>
            }
        </>
    )
}
export default Layout;