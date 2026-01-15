import React, { useEffect, useState, useRef } from "react";
import { Eye, EyeClosed } from 'lucide-react';
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./assets/signin.css";
import signvideo from "./assets/cfsignin.mp4";

export default function SignIn() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const usernameRef = useRef(null);
    const passwordRef = useRef(null);

    const validation = () => {
        let valid = true;
        if (!usernameRef.current.value) {
            valid = false;
        }
        if (!passwordRef.current.value) {
            valid = false;
        }
        return valid;
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validation()) {
            axios.post("/api/login", {
                username: usernameRef?.current?.value,
                password: passwordRef?.current?.value
            }).then((res) => {
                if (res.data.status) {
                    toast.success(res.data.message);
                    navigate('/addpost');
                } else {
                    toast.error(res.data.message);
                }
            }).catch((err) => {
                toast.error(err);
            })
        }
    }
    return (
        <>
            <div style={{ width: '100%', height: '100vh' }} className='is-position-absolute'>
                <video className='videoSign' src={signvideo} autoPlay loop muted></video>
            </div>
            <section className="section ht1x is-flex is-align-items-center is-justify-content-center">
                <div className="card userinfo">
                    <h1 className="title has-background-black-bis">
                        <span className="has-text-white"> Vyapar</span> <span style={{ color: '#f5b820' }}>Online</span>
                    </h1>
                    <div className="field pt-6">
                        <label className="label has-text-left">Username</label>
                        <div className="control">
                            <input ref={usernameRef} name="username" className="input" type="text" placeholder="Enter your username" />
                        </div>
                    </div>
                    <div className="field pt-3">
                        <label className="label has-text-left">Password</label>
                        <div className="control">
                            <input ref={passwordRef} name="password" className="input" type={showPassword ? "text" : "password"} placeholder="Enter your password" />
                            <span style={{ left: '45%', top: '-30px', cursor: 'pointer' }} className="icon is-small is-right is-relative">
                                {
                                    showPassword ? <Eye onClick={() => setShowPassword(!showPassword)} /> : <EyeClosed onClick={() => setShowPassword(!showPassword)} />
                                }
                            </span>
                        </div>
                    </div>
                    <div className="buttons">
                        <button className="button is-primary" onClick={handleSubmit}>Login</button>
                    </div>
                </div>
            </section>
        </>
    )
}