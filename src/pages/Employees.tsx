import React, { useEffect, useState } from "react";
import { FaTimes, FaUsers, FaUserPlus, FaSpinner, FaEdit, FaTrash } from 'react-icons/fa';
import Modal from 'react-modal';
import EmployeeCard from '../components/EmployeeCard';
import type { Employee } from '../types/index';
import UserService from '../services/UserServices';
import { useAuth } from '../context/AuthContext';

// Set app element for accessibility
Modal.setAppElement('#root');

const classes = {
    Container: 'h-full bg-white border-b-8 border-black relative overflow-hidden',
    BackgroundElements: 'absolute inset-0 pointer-events-none',
    BgSquare1: 'absolute top-20 left-10 w-16 h-16 bg-red-500 border-4 border-black transform rotate-45 opacity-30',
    BgSquare2: 'absolute bottom-40 right-20 w-12 h-12 bg-red-500 border-4 border-black transform -rotate-12 opacity-20',
    BgTriangle: 'absolute top-40 right-40 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[40px] border-b-red-500 opacity-25',
    Content: ' mx-auto px-4 py-16 relative z-10',
    
    // Header Styles
    Header: 'flex justify-between items-center mb-12 sm:px-6 px-2 -mt-8 sm:gap-0 gap-12',
    HeaderLeft: 'flex flex-col',
    Title: 'sm:text-5xl text-2xl w-auto font-black text-black uppercase tracking-widest transform -skew-x-3 mb-2',
    Subtitle: 'sm:text-lg text-sm font-bold text-white bg-red-500 border-4 border-black px-4 py-2 inline-block shadow-[4px_4px_0px_0px_#000] uppercase tracking-wide transform ',
    
    // Action Buttons
    ButtonGroup: 'flex items-center gap-4',
    AddButton: 'bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black sm:py-4 py-2 sm:px-8 px-2 uppercase tracking-widest sm:text-lg text-[10px] shadow-[6px_6px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200 flex items-center gap-3',
    
    // Employee Grid with Action Buttons
    Grid: 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 justify-items-center mx-auto px-6',
    EmployeeContainer: 'relative group',
    ActionButtons: 'absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2 z-20',
    EditButton: 'bg-blue-500 hover:bg-blue-600 border-2 border-black text-white p-2 shadow-[2px_2px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] transform hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200',
    DisabledEditButton: 'bg-gray-400 border-2 border-gray-500 text-gray-200 p-2 cursor-not-allowed opacity-50',
    DeleteButton: 'bg-red-500 hover:bg-red-600 border-2 border-black text-white p-2 shadow-[2px_2px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] transform hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200',
    DisabledDeleteButton: 'bg-gray-400 border-2 border-gray-500 text-gray-200 p-2 cursor-not-allowed opacity-50',
    
    // Modal Styles (existing classes remain the same...)
    ModalOverlay: 'fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4',
    ModalContent: 'bg-white border-4 border-black max-w-2xl w-full shadow-[16px_16px_0px_0px_#000] relative',
    ModalHeader: 'bg-red-500 border-b-4 border-black p-3 flex justify-between items-center',
    ModalTitle: 'text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3',
    CloseButton: 'text-white hover:text-red-200 text-3xl cursor-pointer transform hover:scale-110 transition-all duration-200',
    
    // Form Styles
    ModalBody: 'px-8 pt-2',
    Form: 'space-y-2',
    FormGroup: 'space-y-6',
    Label: 'text-black font-black text-sm uppercase tracking-widest mt-1',
    Input: 'w-full bg-white border-4 border-black px-4 py-3 text-black font-bold placeholder-gray-500 focus:outline-none focus:border-red-500 focus:shadow-[4px_4px_0px_0px_#ef4444] transition-all duration-200',
    Select: 'w-full bg-white border-4 border-black px-4 py-3 text-black font-bold focus:outline-none focus:border-red-500 focus:shadow-[4px_4px_0px_0px_#ef4444] transition-all duration-200',
    
    // Button Group
    ButtonGroup2: 'flex justify-end gap-4 py-6 ',
    CancelButton: 'bg-gray-200 hover:bg-gray-300 border-4 border-black text-black font-black py-3 px-6 uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200',
    SubmitButton: 'bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-3 px-8 uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200 flex items-center gap-2',
    
    // Messages
    ErrorMessage: 'bg-red-100 border-4 border-red-500 text-red-700 px-4 py-3 font-black uppercase tracking-wide mb-4 shadow-[4px_4px_0px_0px_#ef4444]',
    SuccessMessage: 'bg-green-100 border-4 border-green-500 text-green-700 px-4 py-3 font-black uppercase tracking-wide mb-4 shadow-[4px_4px_0px_0px_#22c55e]',
    
    // Delete Confirmation Modal
    DeleteModalContent: 'bg-white border-4 border-black max-w-md w-full shadow-[16px_16px_0px_0px_#000] relative',
    DeleteModalHeader: 'bg-red-500 border-b-4 border-black p-4 flex justify-between items-center',
    DeleteModalTitle: 'text-xl font-black text-white uppercase tracking-wide flex items-center gap-2',
    DeleteModalBody: 'p-6',
    DeleteModalText: 'text-black font-bold text-center mb-6',
    DeleteModalButtons: 'flex justify-center gap-4',
    CancelDeleteButton: 'bg-gray-500 hover:bg-gray-600 border-4 border-black text-white font-black py-3 px-6 uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200',
    ConfirmDeleteButton: 'bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-3 px-6 uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200',
};

interface AddUserFormData {
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'employee';
    department?: string;
    designation?: string;
}

const Employees: React.FC = () => {
    const [employeesData, setEmployeesData] = useState<Employee[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingUserId, setEditingUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
    const { user } = useAuth(); // Get current logged-in user
    
    const [formData, setFormData] = useState<AddUserFormData>({
        name: '',
        email: '',
        password: '',
        role: 'employee',
        department: '',
        designation: '',
    });

    // Fetch employees on component mount
    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                console.log('🔍 Fetching employees...');
                const users = await UserService.getAllUsers();
                setEmployeesData(users);
                // ...existing code...
            } catch (error) {
                console.error("❌ Failed to fetch employees:", error);
            }
        };
        fetchEmployees();
    }, []);

    // Open modal for adding user
    const handleOpenModal = () => {
    // ...existing code...
        setIsModalOpen(true);
        setIsEditMode(false);
        setEditingUserId(null);
        setMessage(null);
        setFormData({
            name: '',
            email: '',
            password: '',
            role: 'employee',
            department: '',
            designation: '',
        });
    };

    // Open modal for editing user
    const handleEditUser = (employee: Employee) => {
        // Check if user is trying to edit themselves
        const employeeId = employee.id || (employee as any)._id;
        const currentUserId = user?.id;
        
        if (employeeId === currentUserId) {
            setMessage({ 
                type: 'error', 
                text: 'You cannot edit your own information! Please ask another admin to perform this action.' 
            });
            setTimeout(() => setMessage(null), 5000);
            return;
        }
        
    const userId = employee.id || (employee as any)._id;
        setIsModalOpen(true);
        setIsEditMode(true);
        setEditingUserId(userId);
    // ...existing code...
        setMessage(null);
        setFormData({
            name: employee.name,
            email: employee.email,
            password: '', // This will be ignored in edit mode
            role: employee.role as 'admin' | 'employee',
            designation: employee.designation || '',
        });
    };

    // Close modal
    const handleCloseModal = () => {
    // ...existing code...
        setIsModalOpen(false);
        setIsEditMode(false);
        setEditingUserId(null);
        setMessage(null);
        setFormData({
            name: '',
            email: '',
            password: '',
            role: 'employee',
            department: '',
            designation: '',
        });
    };

    // Handle form input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Validate form
    const validateForm = (): boolean => {
        if (!formData.name.trim()) {
            setMessage({ type: 'error', text: 'Name is required' });
            return false;
        }
        if (!formData.email.trim()) {
            setMessage({ type: 'error', text: 'Email is required' });
            return false;
        }
        
        // Only validate password for new users or if password is provided for updates
        if (!isEditMode && !formData.password.trim()) {
            setMessage({ type: 'error', text: 'Password is required' });
            return false;
        }
        if (formData.password && formData.password.length < 6) {
            setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
            return false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setMessage({ type: 'error', text: 'Please enter a valid email' });
            return false;
        }

        return true;
    };

    // Handle form submission (create or update)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
      
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setMessage(null);

        try {
            if (isEditMode && editingUserId) {
                
                // Update existing user - explicitly exclude password
                const updateData = {
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    role: formData.role,
                    designation: formData.designation?.trim() || undefined,
                };
                
                console.log('🔄 Update data being sent:', updateData);
                const updatedUser = await UserService.updateUser(editingUserId, updateData);
                
                // Update local state
                setEmployeesData(prev => 
                    prev.map(emp => emp.id === editingUserId ? updatedUser : emp)
                );
                
                setMessage({ type: 'success', text: 'User updated successfully!' });
                console.log('✅ User updated successfully:', updatedUser);
                
            } else {
                console.log('🔄 Taking CREATE path');
                // Create new user
                const newUser = await UserService.createUser({
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    role: formData.role,
                    designation: formData.designation?.trim() || undefined,
                    // @ts-ignore - password is required for creation but not in Employee type
                    password: formData.password,
                });

                // Add new user to local state
                setEmployeesData(prev => [...prev, newUser]);
                
                setMessage({ type: 'success', text: 'User created successfully!' });
                console.log('✅ User created successfully:', newUser);
                
            }

            // Close modal after delay
            setTimeout(() => {
                handleCloseModal();
                window.location.reload();
            }, 1000);

        } catch (error: any) {
            console.error(`❌ Failed to ${isEditMode ? 'update' : 'create'} user:`, error);
            
            let errorMessage = `Failed to ${isEditMode ? 'update' : 'create'} user`;
            
            if (error.response?.status === 409) {
                errorMessage = 'Email already exists';
            } else if (error.response?.status === 400) {
                errorMessage = error.response.data?.message || 'Invalid user data';
            } else if (error.response?.status === 404) {
                errorMessage = 'User not found';
            } else if (!error.response) {
                errorMessage = 'Network error - please check your connection';
            }
            
            setMessage({ type: 'error', text: errorMessage });
        } finally {
            setLoading(false);
        }
    };

    // Handle delete user - open confirmation modal
    const handleDeleteUser = (employee: Employee) => {
        // Check if user is trying to delete themselves
        const employeeId = employee.id || (employee as any)._id;
        const currentUserId = user?.id;
        
        if (employeeId === currentUserId) {
            setMessage({ 
                type: 'error', 
                text: 'You cannot delete yourself! Please ask another admin to perform this action.' 
            });
            setTimeout(() => setMessage(null), 5000);
            return;
        }
        
        setEmployeeToDelete(employee);
        setIsDeleteModalOpen(true);
    };

    // Confirm delete user
    const confirmDeleteUser = async () => {
        if (!employeeToDelete) return;
        
        try {
            console.log('🗑️ Deleting user:', employeeToDelete);
            const userId = employeeToDelete.id || (employeeToDelete as any)._id;
            console.log('🗑️ Using user ID:', userId);
            
            await UserService.deleteUser(userId);
            
            // Remove user from local state
            setEmployeesData(prev => prev.filter(emp => (emp.id || (emp as any)._id) !== userId));
            
            console.log('✅ User deleted successfully');
            
            // Show success message temporarily
            setMessage({ type: 'success', text: `${employeeToDelete.name} deleted successfully` });
            setTimeout(() => setMessage(null), 3000);
            
        } catch (error: any) {
            console.error('❌ Failed to delete user:', error);
            
            let errorMessage = 'Failed to delete user';
            
            if (error.response?.status === 404) {
                errorMessage = 'User not found';
            } else if (error.response?.status === 403) {
                errorMessage = 'Permission denied';
            } else if (!error.response) {
                errorMessage = 'Network error - please check your connection';
            }
            
            setMessage({ type: 'error', text: errorMessage });
        } finally {
            setIsDeleteModalOpen(false);
            setEmployeeToDelete(null);
        }
    };

    // Cancel delete user
    const cancelDeleteUser = () => {
        setIsDeleteModalOpen(false);
        setEmployeeToDelete(null);
    };

    return (
        <div className={classes.Container}>
            <div className={classes.BackgroundElements}>
                <div className={classes.BgSquare1}></div>
                <div className={classes.BgSquare2}></div>
                <div className={classes.BgTriangle}></div>
            </div>
            
            <div className={classes.Content}>
                {/* Header with Title and Add Button */}
                <div className={classes.Header}>
                    <div className={classes.HeaderLeft}>
                        <h1 className={classes.Title}>Manage Employees</h1>
                        <p className={classes.Subtitle}>
                            <FaUsers className="inline mr-2" />
                            Team Management
                        </p>
                    </div>
                    
                    <button 
                        onClick={handleOpenModal}
                        className={classes.AddButton}
                    >
                        <FaUserPlus size={20} />
                        Add User
                    </button>
                </div>

                {/* Success/Error Messages */}
                {message && (
                    <div className={message.type === 'error' ? classes.ErrorMessage : classes.SuccessMessage}>
                        {message.text}
                    </div>
                )}

                {/* Employees Grid with Action Buttons */}
                <div className={classes.Grid}>
                    {employeesData.map((employee, idx) => {
                        const employeeId = employee.id || (employee as any)._id;
                        const currentUserId = user?.id;
                        const isCurrentUser = employeeId === currentUserId;
                        
                        return (
                            <div key={employee.id || employee.email || idx} className={classes.EmployeeContainer}>
                                {/* Action Buttons - Show on Hover */}
                                <div className={classes.ActionButtons}>
                                    
                                    <button
                                        onClick={() => handleDeleteUser(employee)}
                                        className={isCurrentUser 
                                            ? classes.DisabledDeleteButton
                                            : classes.DeleteButton
                                        }
                                        title={isCurrentUser ? "You cannot delete yourself" : "Delete User"}
                                        disabled={isCurrentUser}
                                    >
                                        <FaTrash size={14} />
                                    </button>
                                </div>
                                
                                <EmployeeCard 
                                employee={employee}
                                onEdit={!isCurrentUser ? handleEditUser : undefined}
                                isCurrentUser={isCurrentUser}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Add User Modal */}
            <Modal
                isOpen={isModalOpen && !isEditMode}
                onRequestClose={handleCloseModal}
                className={classes.ModalContent}
                overlayClassName={classes.ModalOverlay}
            >
                <div className={classes.ModalHeader}>
                    <h2 className={classes.ModalTitle}>
                        <FaUserPlus />
                        Add New User
                    </h2>
                    <button onClick={handleCloseModal} className={classes.CloseButton}>
                        <FaTimes />
                    </button>
                </div>
                <div className={classes.ModalBody}>
                    {message && (
                        <div className={message.type === 'error' ? classes.ErrorMessage : classes.SuccessMessage}>
                            {message.text}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className={classes.Form}>
                        {/* Name */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="name" className={classes.Label}>
                                Full Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter full name"
                                className={classes.Input}
                                disabled={loading}
                                required
                            />
                        </div>
                        {/* Email */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="email" className={classes.Label}>
                                Email Address *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter email address"
                                className={classes.Input}
                                disabled={loading}
                                required
                            />
                        </div>
                        {/* Password */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="password" className={classes.Label}>
                                Password *
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter password"
                                className={classes.Input}
                                disabled={loading}
                                required
                            />
                        </div>
                        {/* Role */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="role" className={classes.Label}>
                                Role *
                            </label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleInputChange}
                                className={classes.Select}
                                disabled={loading}
                                required
                            >
                                <option value="employee">Employee</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        {/* Designation */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="designation" className={classes.Label}>
                                Designation
                            </label>
                            <input
                                type="text"
                                id="designation"
                                name="designation"
                                value={formData.designation}
                                onChange={handleInputChange}
                                placeholder="Enter Designation"
                                className={classes.Input}
                                disabled={loading}
                            />
                        </div>
                        <div className={classes.ButtonGroup2}>
                            <button
                                type="button"
                                onClick={handleCloseModal}
                                className={classes.CancelButton}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className={classes.SubmitButton}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <FaSpinner className="animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    <>
                                        <FaUserPlus />
                                        Create User
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Edit User Modal */}
            <Modal
                isOpen={isModalOpen && isEditMode}
                onRequestClose={handleCloseModal}
                className={classes.ModalContent}
                overlayClassName={classes.ModalOverlay}
            >
                <div className={classes.ModalHeader}>
                    <h2 className={classes.ModalTitle}>
                        <FaEdit />
                        Edit User
                    </h2>
                    <button onClick={handleCloseModal} className={classes.CloseButton}>
                        <FaTimes />
                    </button>
                </div>
                <div className={classes.ModalBody}>
                    {message && (
                        <div className={message.type === 'error' ? classes.ErrorMessage : classes.SuccessMessage}>
                            {message.text}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className={classes.Form}>
                        {/* Name */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="name" className={classes.Label}>
                                Full Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter full name"
                                className={classes.Input}
                                disabled={loading}
                                required
                            />
                        </div>
                        {/* Email */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="email" className={classes.Label}>
                                Email Address *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter email address"
                                className={classes.Input}
                                disabled={loading}
                                required
                            />
                        </div>
                        {/* Role */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="role" className={classes.Label}>
                                Role *
                            </label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleInputChange}
                                className={classes.Select}
                                disabled={loading}
                                required
                            >
                                <option value="employee">Employee</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        {/* Designation */}
                        <div className={classes.FormGroup}>
                            <label htmlFor="designation" className={classes.Label}>
                                Designation
                            </label>
                            <input
                                type="text"
                                id="designation"
                                name="designation"
                                value={formData.designation}
                                onChange={handleInputChange}
                                placeholder="Enter Designation"
                                className={classes.Input}
                                disabled={loading}
                            />
                        </div>
                        <div className={classes.ButtonGroup2}>
                            <button
                                type="button"
                                onClick={handleCloseModal}
                                className={classes.CancelButton}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className={classes.SubmitButton}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <FaSpinner className="animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <FaEdit />
                                        Update User
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onRequestClose={cancelDeleteUser}
                className={classes.DeleteModalContent}
                overlayClassName={classes.ModalOverlay}
            >
                <div className={classes.DeleteModalHeader}>
                    <h2 className={classes.DeleteModalTitle}>
                        <FaTrash />
                        Confirm Delete
                    </h2>
                    <button onClick={cancelDeleteUser} className={classes.CloseButton}>
                        <FaTimes />
                    </button>
                </div>
                <div className={classes.DeleteModalBody}>
                    <p className={classes.DeleteModalText}>
                        Are you sure you want to delete "<strong>{employeeToDelete?.name}</strong>"?
                        <br />
                        <br />
                        This action cannot be undone.
                    </p>
                    <div className={classes.DeleteModalButtons}>
                        <button
                            onClick={cancelDeleteUser}
                            className={classes.CancelDeleteButton}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={confirmDeleteUser}
                            className={classes.ConfirmDeleteButton}
                        >
                            <FaTrash className="inline mr-2" />
                            Delete
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Employees;
