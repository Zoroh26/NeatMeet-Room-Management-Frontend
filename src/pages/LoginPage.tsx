import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';
import { MdSecurity } from 'react-icons/md';
import { useAuth } from '../context/AuthContext'; // <-- ADD THIS
import { useNavigate } from 'react-router-dom';    // <-- ADD THIS

interface LoginFormData {
    email: string;
    password: string;
}

const classes = {
    Container: 'min-h-screen bg-white flex items-center justify-center relative overflow-hidden',
    BackgroundElements: 'absolute inset-0 pointer-events-none',
    BgShape1: 'absolute top-20 left-20 w-16 h-16 bg-red-500 border-4 border-black transform rotate-45 opacity-30',
    BgShape2: 'absolute bottom-32 right-32 w-12 h-20 bg-red-500 border-4 border-black transform -rotate-12 opacity-25',
    FormContainer: 'bg-white border-4 border-black rounded-none w-full max-w-md p-8 shadow-[12px_12px_0px_0px_#000] hover:shadow-[16px_16px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300 relative z-10',
    Header: 'text-center mb-8',
    Title: 'text-4xl font-black text-black uppercase tracking-wider mb-4 transform -skew-x-3',
    Subtitle: 'text-lg font-bold text-white bg-red-500 border-3 border-black px-4 py-2 inline-block transform  shadow-[3px_3px_0px_0px_#000]',
    Form: 'space-y-6',
    InputGroup: 'space-y-2',
    Label: 'text-black text-sm font-black uppercase tracking-widest flex items-center',
    InputContainer: 'relative',
    Input: 'w-full px-12 py-4 bg-gray-50 border-4 border-black rounded-none text-black font-bold placeholder-gray-500 focus:outline-none focus:bg-white focus:border-red-500 transition-all duration-200',
    InputIcon: 'absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-xl',
    SubmitButton: 'w-full bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-4 px-6 uppercase tracking-widest text-lg shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#000] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-red-300',
    ErrorMessage: 'text-red-600 bg-red-100 border-2 border-red-500 px-3 py-2 text-sm font-bold uppercase tracking-wide transform  mt-1',
};

const LoginForm: React.FC = () => {
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: ''
    });
     const { login } = useAuth(); // <-- ADD THIS
    const navigate = useNavigate(); // <-- ADD THIS

    const [errors, setErrors] = useState<Partial<LoginFormData>>({});
    const [loginError, setLoginError] = useState('');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Handle input changes
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        
        
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name as keyof LoginFormData]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Validate form data
    const validateForm = (): boolean => {

        const newErrors: Partial<LoginFormData> = {};

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required!';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format!';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required!';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        console.log('LoginPage - Form submitted with:', formData);
        
        if (validateForm()) {
            console.log('LoginPage - Validation passed, attempting login...');
            const success = login(formData.email, formData.password);
            console.log('LoginPage - Login result:', success);
            if (success) {
                setLoginError('');
                console.log('LoginPage - Login successful, navigating to /');
                navigate('/'); // Redirect to home page after successful login
            } else {
                console.log('LoginPage - Login failed');
                setLoginError('Invalid email or password');
            }
        } else {
            console.log('LoginPage - Validation failed');
        }
    };

    return (
        <div className={classes.Container}>
            {/* Background decorative elements */}
            <div className={classes.BackgroundElements}>
                <div className={classes.BgShape1}></div>
                <div className={classes.BgShape2}></div>
            </div>

            <div className={classes.FormContainer}>
                {/* Header */}
                <div className={classes.Header}>
                    <h1 className={classes.Title}>Login</h1>
                    <p className={classes.Subtitle}>
                        <MdSecurity className="inline mr-2" />
                        Welcome Back
                    </p>
                </div>

            

                {/* Form */}
                <form onSubmit={handleSubmit} className={classes.Form}>
                    {/* Email Input */}
                    <div className={classes.InputGroup}>
                        <label htmlFor="email" className={classes.Label}>
                            <FaEnvelope className="mr-2" />
                            Email
                        </label>
                        <div className={classes.InputContainer}>
                            <FaEnvelope className={classes.InputIcon} />
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter your email"
                                className={classes.Input}
                                autoComplete="email"
                            />
                        </div>
                        {errors.email && <div className={classes.ErrorMessage}>{errors.email}</div>}
                    </div>

                    {/* Password Input */}
                    <div className={classes.InputGroup}>
                        <label htmlFor="password" className={classes.Label}>
                            <FaLock className="mr-2" />
                            Password
                        </label>
                        <div className={classes.InputContainer}>
                            <FaLock className={classes.InputIcon} />
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter your password"
                                className={classes.Input}
                                autoComplete="current-password"
                            />
                        </div>
                        {errors.password && <div className={classes.ErrorMessage}>{errors.password}</div>}
                    </div>

                    {/* Login Error */}
                    {loginError && <div className={classes.ErrorMessage}>{loginError}</div>}

                    {/* Submit Button */}
                    <button type="submit" className={classes.SubmitButton}>
                        <FaSignInAlt className="inline mr-2" />
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;
