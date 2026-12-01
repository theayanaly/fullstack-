import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Validation from './SignupValidation';
import './Signup.css';

function Signup() {
    const [values, setValues] = useState({
        name: '',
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

        const errs = Validation(values);
        setErrors(errs);

        if (errs.name === "" && errs.email === "" && errs.password === "") {
            setSubmitting(true);
            axios.post('http://localhost:30081/signup', values)
                .then(res => {
                    setSubmitting(false);
                    navigate('/');
                })
                .catch(err => {
                    setSubmitting(false);
                    console.log(err);
                });
        }
    };

    return (
        <div className="auth-stage">
            {/* Animated Pink, Light Blue & White Orbs */}
            <span className="orb orb-pink"></span>
            <span className="orb orb-blue"></span>
            <span className="orb orb-white"></span>

            <div className="auth-card">
                <div className="auth-header">
                    <span className="auth-badge">New Member</span>
                    <h2 className="auth-title">Sign-Up</h2>
                    <p className="auth-subtitle">Create your account to get started</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="field-box">
                        <label htmlFor="name">Name</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Enter Name"
                            name="name"
                            value={values.name}
                            onChange={handleInput}
                            className={`field-input ${errors.name ? 'input-error' : ''}`}
                        />
                        {errors.name && <span className="error-msg">{errors.name}</span>}
                    </div>

                    <div className="field-box">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter Email"
                            name="email"
                            value={values.email}
                            onChange={handleInput}
                            className={`field-input ${errors.email ? 'input-error' : ''}`}
                        />
                        {errors.email && <span className="error-msg">{errors.email}</span>}
                    </div>

                    <div className="field-box">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter Password"
                            name="password"
                            value={values.password}
                            onChange={handleInput}
                            className={`field-input ${errors.password ? 'input-error' : ''}`}
                        />
                        {errors.password && <span className="error-msg">{errors.password}</span>}
                    </div>

                    <button type="submit" className="btn-submit-anim" disabled={submitting}>
                        {submitting ? 'Creating Account...' : 'Sign up'}
                    </button>

                    <p className="policy-note">
                        You are Agree To our Terms or Policies.
                    </p>

                    <Link to="/" className="btn-secondary-link">
                        Login
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default Signup;