import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaIdCard, FaUserPlus } from 'react-icons/fa';
import { MdWork, MdSecurity } from 'react-icons/md';

interface RegisterFormData {
    name: string;
    email: string;
    password: string;
    designation: string;
    role: string;
}

const classes = {
    Container: 'min-h-screen bg-white flex items-center justify-center relative overflow-hidden',
    BackgroundElements: 'absolute inset-0 pointer-events-none',
    BgShape1: 'absolute top-20 left-20 w-16 h-16 bg-red-500 border-4 border-black transform rotate-45 opacity-30',
    BgShape2: 'absolute bottom-32 right-32 w-12 h-20 bg-red-500 border-4 border-black transform -rotate-12 opacity-25',
    FormContainer: 'bg-white border-4 border-black rounded-none w-full max-w-lg p-8 shadow-[12px_12px_0px_0px_#000]  transform  transition-all duration-300 relative z-10',
    Header: 'text-center mb-8',
    Title: 'text-4xl font-black text-black uppercase tracking-wider mb-4 transform -skew-x-3',
    Subtitle: 'text-lg font-bold text-white bg-red-500 border-3 border-black px-4 py-2 inline-block transform  shadow-[3px_3px_0px_0px_#000]',
    Form: 'space-y-6',
    InputGroup: 'space-y-2',
    Label: 'text-black text-sm font-black uppercase tracking-widest flex items-center',
    InputContainer: 'relative',
    Input: 'w-full px-12 py-4 bg-gray-50 border-4 border-black rounded-none text-black font-bold placeholder-gray-500 focus:outline-none focus:bg-white focus:border-red-500 transition-all duration-200',
    InputIcon: 'absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-xl',
    Select: 'w-full px-12 py-4 bg-gray-50 border-4 border-black rounded-none text-black font-bold focus:outline-none focus:bg-white focus:border-red-500 transition-all duration-200 cursor-pointer',
    SubmitButton: 'w-full bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-4 px-6 uppercase tracking-widest text-lg shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#000] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-red-300',
    ErrorMessage: 'text-red-600 bg-red-100 border-2 border-red-500 px-3 py-2 text-sm font-bold uppercase tracking-wide transform  mt-1',
};

const RegisterForm: React.FC = () => {
    const [formData, setFormData] = useState<RegisterFormData>({
        name: '',
        email: '',
        password: '',
        designation: '',
        role: 'employee'
    });

    const [errors, setErrors] = useState<Partial<RegisterFormData>>({});

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Handle input changes
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name as keyof RegisterFormData]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Validate form data
    const validateForm = (): boolean => {
        const newErrors: Partial<RegisterFormData> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required!';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required!';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format!';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required!';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters!';
        }

        if (!formData.designation.trim()) {
            newErrors.designation = 'Designation is required!';
        }

        if (!formData.role) {
            newErrors.role = 'Role is required!';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        console.log('=== REGISTER FORM SUBMISSION ===');
        console.log('Form Data:', formData);
        console.log('Timestamp:', new Date().toISOString());
        
        if (validateForm()) {
            console.log('✅ REGISTRATION SUCCESS');
            console.log(JSON.stringify(formData, null, 2));
            
           
            
            // Reset form
            setFormData({
                name: '',
                email: '',
                password: '',
                designation: '',
                role: 'employee'
            });
        } else {
            console.log('VALIDATION FAILED!!');
            console.log('Errors:', errors);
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
                    <h1 className={classes.Title}>Register</h1>
                    <p className={classes.Subtitle}>
                        <FaUserPlus className="inline mr-2" />
                        Join NeatMeet
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className={classes.Form}>
                    {/* Name Input */}
                    <div className={classes.InputGroup}>
                        <label htmlFor="name" className={classes.Label}>
                            <FaUser className="mr-2" />
                            Full Name
                        </label>
                        <div className={classes.InputContainer}>
                            <FaUser className={classes.InputIcon} />
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter your full name"
                                className={classes.Input}
                            />
                        </div>
                        {errors.name && <div className={classes.ErrorMessage}>{errors.name}</div>}
                    </div>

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
                            />
                        </div>
                        {errors.password && <div className={classes.ErrorMessage}>{errors.password}</div>}
                    </div>

                    {/* Designation Input */}
                    <div className={classes.InputGroup}>
                        <label htmlFor="designation" className={classes.Label}>
                            <MdWork className="mr-2" />
                            Designation
                        </label>
                        <div className={classes.InputContainer}>
                            <MdWork className={classes.InputIcon} />
                            <input
                                type="text"
                                id="designation"
                                name="designation"
                                value={formData.designation}
                                onChange={handleInputChange}
                                placeholder="Enter your job title"
                                className={classes.Input}
                            />
                        </div>
                        {errors.designation && <div className={classes.ErrorMessage}>{errors.designation}</div>}
                    </div>

                    {/* Role Select */}
                    <div className={classes.InputGroup}>
                        <label htmlFor="role" className={classes.Label}>
                            <MdSecurity className="mr-2" />
                            Role
                        </label>
                        <div className={classes.InputContainer}>
                            <MdSecurity className={classes.InputIcon} />
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleInputChange}
                                className={classes.Select}
                            >
                                <option value="employee">Employee</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        {errors.role && <div className={classes.ErrorMessage}>{errors.role}</div>}
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className={classes.SubmitButton}>
                        <FaUserPlus className="inline mr-2" />
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterForm;
