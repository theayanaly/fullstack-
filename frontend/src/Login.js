import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import validation from './LoginValidation';
import axios from 'axios';
import './Login.css';

function Login() {
    const [values, setValues] = useState({
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const handleInput = (event) => {
        setValues(prev => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const err = validation(values);
        setErrors(err);

        if (err.email === "" && err.password === "") {
            setSubmitting(true);
            axios.post('http://localhost:30081/login', values)
                .then(res => {
                    setSubmitting(false);
                    if (res.data === "Success") {
                        navigate('/home');
                    } else {
                        alert("Invalid Email or password");
                    }
                })
                .catch(serverError => {
                    setSubmitting(false);
                    console.log(serverError);
                });
        }
    };

    return (
        <div className="login-stage">
            {/* Animated Pink, Light Blue & White Orbs */}
            <span className="l-orb l-orb-pink"></span>
            <span className="l-orb l-orb-blue"></span>
            <span className="l-orb l-orb-white"></span>

            <div className="login-card">
                <div className="login-header">
                    <span className="login-badge">Welcome Back</span>
                    <h2 className="login-title">Sign-In</h2>
                    <p className="login-subtitle">Sign in to continue to your workspace</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="l-field-box">
                        <label htmlFor="email"><strong>Email</strong></label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter Email"
                            name="email"
                            value={values.email}
                            onChange={handleInput}
                            className={`l-field-input ${errors.email ? 'l-input-error' : ''}`}
                        />
                        {errors.email && <span className="l-error-msg"> {errors.email}</span>}
                    </div>

                    <div className="l-field-box">
                        <label htmlFor="password"><strong>Password</strong></label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter password"
                            name="password"
                            value={values.password}
                            onChange={handleInput}
                            className={`l-field-input ${errors.password ? 'l-input-error' : ''}`}
                        />
                        {errors.password && <span className="l-error-msg"> {errors.password}</span>}
                    </div>

                    <button type="submit" className="btn-login-anim" disabled={submitting}>
                        <strong>{submitting ? 'Logging in...' : 'Log in'}</strong>
                    </button>

                    <p className="l-policy-note">You are Agree to Our Terms or Policies.</p>

                    <Link to="/signup" className="btn-signup-link">
                        Create Account
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default Login;