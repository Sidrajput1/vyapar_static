import React, { useState, useEffect, useRef } from "react"
import { FileUp, UserRound, Mail, Phone, Briefcase, ImageUp, Send } from 'lucide-react';
import { toast } from "react-toastify";
import gsap from "gsap";
import axios from "axios";
import emailjs from "@emailjs/browser";
import '../assets/resumeform.css';

function ResumeUploadForm(props) {
    const firstNameRef = useRef(null);
    const lastNameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const positionRef = useRef(null);
    const resumeRef = useRef(null);
    const coverLetterRef = useRef(null);
    const formRef = useRef(null);

    const errFirstnameRef = useRef(null);
    const errLastnameRef = useRef(null);
    const errEmailRef = useRef(null);
    const errPhoneRef = useRef(null);
    const errPositionRef = useRef(null);
    const errResumeRef = useRef(null);
    const errCoverLetterRef = useRef(null);

    const [file, Setfile] = useState(null);
    const [ismobile, setIsMobile] = useState(false);

    const isValid = () => {
        let valid = true;
        if (!firstNameRef.current?.value) {
            valid = false;
            errFirstnameRef.current?.classList.remove("is-hidden");
        } else {
            errFirstnameRef.current?.classList.add("is-hidden");
        }
        if (!lastNameRef.current?.value) {
            valid = false;
            errLastnameRef.current?.classList.remove("is-hidden");
        } else {
            errLastnameRef.current?.classList.add("is-hidden");
        }
        if (!emailRef.current?.value) {
            valid = false;
            errEmailRef.current?.classList.remove("is-hidden");
        } else {
            errEmailRef.current?.classList.add("is-hidden");
        }
        if (!phoneRef.current?.value) {
            valid = false;
            errPhoneRef.current?.classList.remove("is-hidden");
        } else {
            errPhoneRef.current?.classList.add("is-hidden");
        }
        if (!positionRef.current?.value) {
            valid = false;
            errPositionRef.current?.classList.remove("is-hidden");
        } else {
            errPositionRef.current?.classList.add("is-hidden");
        }
        if (!resumeRef.current?.value) {
            valid = false;
            errResumeRef.current?.classList.remove("is-hidden");
        } else {
            errResumeRef.current?.classList.add("is-hidden");
        }
        // if (!coverLetterRef.current?.value) {
        //     valid = false;
        //     errCoverLetterRef.current?.classList.remove("is-hidden");
        // }
        return valid;
    }

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const file = files[0];
        Setfile(file);
        if (name === 'resume') {
            const reader = new FileReader();
            reader.onload = function (event) {
                resumeRef.current.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        if (!isValid()) {
            return;
        }
        try {
            const formData = new FormData();
            formData.append('firstName', firstNameRef.current.value);
            formData.append('lastName', lastNameRef.current.value);
            formData.append('email', emailRef.current.value);
            formData.append('phone', phoneRef.current.value);
            formData.append('position', positionRef.current.value);
            formData.append('coverLetter', coverLetterRef.current.value);
            if (file) {
                formData.append('resume', file);
            }

            // Using axios to send to our Node/Express backend
            const response = await axios.post('/api/application', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.status === 200) {
                toast.success('Application submitted successfully!');
                props.toggleResumeForm();

                // Reset form
                firstNameRef.current.value = '';
                lastNameRef.current.value = '';
                emailRef.current.value = '';
                phoneRef.current.value = '';
                positionRef.current.value = '';
                resumeRef.current.value = '';
                coverLetterRef.current.value = '';
                Setfile(null);
            } else {
                toast.error('Failed to submit application');
            }

        } catch (error) {
            console.error('Submission error:', error);
            toast.error(error?.response?.data || 'Network error. Please try again.');
        }
    }

    useEffect(() => {
        gsap.from('.resumeform', {
            opacity: 0,
            y: 100,
            duration: 1,
            ease: 'power3.out'
        });
    }, []);
    return (
        <div className={`hero is-fullheight is-light resumeform `}>
            <div className="hero-body">
                <div className={`container`}>
                    <div className="columns is-centered">
                        <div className={`column has-text-left is-8-tablet is-6-desktop`}>
                            <div className={`box is-radiusless is-relative pt-0 animate__animated animate__slideInUp`}>
                                <span className='delete is-medium is-relative closeform-dim ' onClick={props?.toggleResumeForm}></span>
                                <div className="has-text-centered mb-4">
                                    <h1 className={`title has-text-grey barlow var-fnt`}>
                                        Submit Your Application
                                    </h1>
                                </div>
                                <form ref={formRef}>
                                    {/* Name Fields */}
                                    <div className="columns">
                                        <div className={`column ${ismobile ? ' pt-0' : ' '}`}>
                                            <div className="field">
                                                <label className="label">First Name</label>
                                                <div className="control has-icons-left is-height3x">
                                                    <input
                                                        className="input"
                                                        type="text"
                                                        ref={firstNameRef}
                                                        name="firstName"
                                                        placeholder="Enter your first name"
                                                        required
                                                    />
                                                    <span className="icon is-small is-left">
                                                        <UserRound />
                                                    </span>
                                                    <span className="delete has-background-danger is-invalid is-hidden" ref={errFirstnameRef}></span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className={`column ${ismobile ? ' pt-0 pb-0' : ' '}`}>
                                            <div className="field">
                                                <label className="label">Last Name</label>
                                                <div className="control is-height3x has-icons-left">
                                                    <input
                                                        className="input"
                                                        type="text"
                                                        ref={lastNameRef}
                                                        name="lastName"
                                                        placeholder="Enter your last name"
                                                        required
                                                    />
                                                    <span className="icon is-small is-left">
                                                        <UserRound />
                                                    </span>
                                                    <span className="delete has-background-danger is-invalid is-hidden" ref={errLastnameRef}></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="field">
                                        <label className="label">Email Address</label>
                                        <div className="control is-height3x has-icons-left">
                                            <input
                                                className="input"
                                                type="email"
                                                ref={emailRef}
                                                name="email"
                                                placeholder="your.email@example.com"
                                                required
                                            />
                                            <span className="icon is-small is-left">
                                                <Mail />
                                            </span>
                                            <span className="delete has-background-danger is-invalid is-hidden" ref={errEmailRef}></span>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="field">
                                        <label className="label">Phone Number</label>
                                        <div className="control is-height3x has-icons-left">
                                            <input
                                                className="input"
                                                type="tel"
                                                ref={phoneRef}
                                                name="phone"
                                                placeholder="+91974585XXXX"
                                                required
                                            />
                                            <span className="icon is-small is-left">
                                                <Phone />
                                            </span>
                                            <span className="delete has-background-danger is-invalid is-hidden" ref={errPhoneRef}></span>
                                        </div>
                                    </div>

                                    {/* Position */}
                                    <div className="field">
                                        <label className="label">Position Applying For</label>
                                        <div className="control is-height3x has-icons-left">
                                            <div className="select is-fullwidth">
                                                <select ref={positionRef} name="position" required>
                                                    <option value="">Select a position</option>
                                                    <option value="frontend-developer">Frontend Developer</option>
                                                    <option value="backend-developer">Backend Developer</option>
                                                    <option value="fullstack-developer">Full Stack Developer</option>
                                                    <option value="ui-ux-designer">UI/UX Designer</option>
                                                    <option value="product-manager">Product Manager</option>
                                                    <option value="data-scientist">Data Scientist</option>
                                                    <option value="devops-engineer">DevOps Engineer</option>
                                                    <option value="content-writer">Content Writer</option>
                                                    <option value="field-sales-executive">Field Sales Executive</option>
                                                    <option value="digital-marketer">Digital Marketer</option>
                                                    <option value="sales-marketing-executive">Sales Marketing Executive</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                            <span className="icon is-small is-left">
                                                <Briefcase />
                                            </span>
                                            <span className="delete has-background-danger is-invalid is-hidden" ref={errPositionRef}></span>
                                        </div>
                                    </div>

                                    {/* Resume Upload */}
                                    <div className="field">
                                        <label className="label">Resume/CV</label>
                                        <div className="control ">
                                            <div className="file has-name is-fullwidth">
                                                <label className="file-label">
                                                    <input
                                                        onChange={handleFileChange}
                                                        className="file-input"
                                                        type="file"
                                                        ref={resumeRef}
                                                        id="resume"
                                                        name="resume"
                                                        accept=".pdf,.doc,.docx"
                                                        required
                                                    />
                                                    <span className="file-cta">
                                                        <span className="file-icon">
                                                            <ImageUp />
                                                        </span>
                                                        <span className="file-label">Choose a file…</span>
                                                    </span>
                                                    <span className="file-name">
                                                        {resumeRef?.current?.files[0].name}
                                                    </span>
                                                </label>
                                            </div>

                                        </div>
                                        <p className="help">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                                    </div>

                                    {/* Cover Letter */}
                                    <div className="field">
                                        <label className="label">Cover Letter / Additional Notes</label>
                                        <div className="control">
                                            <textarea
                                                className="textarea"
                                                name="coverLetter"
                                                ref={coverLetterRef}
                                                placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                                                rows={2}
                                            >
                                            </textarea>
                                            <span className="delete has-background-danger is-invalid is-hidden" ref={errCoverLetterRef}></span>
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <div className="field">
                                        <div className="control">
                                            <button
                                                onClick={() => handleSubmit()}
                                                className={`button is-link barlow is-fullwidth is-medium is-radiusless`}
                                                type="button"
                                            >
                                                <span className="icon">
                                                    <Send />
                                                </span>
                                                <span>Submit Application</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="has-text-centered mt-4">
                                        <p className="is-size-7 has-text-grey">
                                            By submitting this form, you agree to our privacy policy and terms of service.
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ResumeUploadForm;