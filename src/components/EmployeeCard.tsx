import React from "react";
import { FaUser, FaEnvelope, FaEdit, FaUserTie } from 'react-icons/fa';
import { MdWork, MdCheckCircle } from 'react-icons/md';
import type { Employee } from '../types/index';

interface EmployeeCardProps {
    employee: Employee;
    onEdit?: (employee: Employee) => void;
    isCurrentUser?: boolean;
}

const classes = {
    // Container
    CardContainer: 'w-[320px] h-[450px] relative group',
    Card: 'w-full h-full bg-white border-4 border-black rounded-none shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-300 flex flex-col justify-between p-6 group-hover:translate-x-1 group-hover:-translate-y-1',
    
    // Avatar
    AvatarContainer: 'flex justify-center mb-6',
    Avatar: 'w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 border-4 border-black rounded-none flex items-center justify-center text-white shadow-[4px_4px_0px_0px_#000] transform rotate-3 hover:rotate-6 transition-transform duration-200',
    
    // Role badge
    RoleBadgeContainer: 'flex justify-center mb-6',
    RoleBadge: 'bg-blue-400 text-black px-6 py-2 border-3 border-black font-black text-sm uppercase tracking-wider transform -rotate-1 shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-200',
    AdminBadge: 'bg-red-400 text-white px-6 py-2 border-3 border-black font-black text-sm uppercase tracking-wider transform rotate-1 shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-200',
    
    // Details
    DetailsContainer: 'flex-1 space-y-3 mb-6',
    DetailRow: 'flex justify-between items-center py-3 border-b-3 border-black last:border-b-0 bg-gray-50 px-4 hover:bg-gray-100 transition-colors duration-200',
    Label: 'text-black text-xs font-black uppercase tracking-widest flex items-center',
    Value: 'text-black text-sm font-bold text-right max-w-[160px] truncate',
    
    // Edit Button
    EditButton: 'w-full bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-4 px-4 uppercase tracking-wide transition-all duration-200 shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-red-400',
    
    // Decorative elements
    DecorativeShape1: 'absolute -top-2 -right-2 w-8 h-8 bg-red-400 border-2 border-black transform rotate-45 opacity-80',
    DecorativeShape2: 'absolute -bottom-2 -left-2 w-6 h-6 bg-blue-400 border-2 border-black rounded-full opacity-70',
    DecorativeShape3: 'absolute top-4 left-4 w-4 h-8 bg-yellow-400 border-2 border-black transform -rotate-12 opacity-60',
};

const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, onEdit, isCurrentUser = false }) => {
    const handleEdit = () => {
        if (onEdit) {
            onEdit(employee);
        }
    };
 
    return (
        <div className={classes.CardContainer}>
            {/* Decorative elements */}
            <div className={classes.DecorativeShape1}></div>
            <div className={classes.DecorativeShape2}></div>
            <div className={classes.DecorativeShape3}></div>
            
            <div className={classes.Card}>
                <div className="flex-1">
                    {/* Avatar */}
                    <div className={classes.AvatarContainer}>
                        <div className={classes.Avatar}>
                            <FaUser className="text-3xl" />
                        </div>
                    </div>

                    {/* Role badge */}
                    <div className={classes.RoleBadgeContainer}>
                        <span className={employee.role === 'admin' ? classes.AdminBadge : classes.RoleBadge}>
                            {employee.role === 'admin' ? 
                                <><FaUserTie className="inline mr-2" />{employee.role.toUpperCase()}</> : 
                                <><FaUser className="inline mr-2" />{employee.role?.toUpperCase()}</>
                            }
                        </span>
                        
                    </div>

                    {/* Employee details */}
                    <div className={classes.DetailsContainer}>
                        <div className={classes.DetailRow}>
                            <span className={classes.Label}>
                                <FaUser className="mr-2" />Name
                            </span>
                            <span className={classes.Value} title={employee.name}>
                                {employee.name}
                            </span>
                        </div>
                        
                        <div className={classes.DetailRow}>
                            <span className={classes.Label}>
                                <FaEnvelope className="mr-2" />Email
                            </span>
                            <span className={classes.Value} title={employee.email || ''}>
                                {employee.email && employee.email.length > 18 
                                    ? employee.email.substring(0, 18) + '...' 
                                    : employee.email || 'Not provided'
                                }
                            </span>
                        </div>
                        
                        <div className={classes.DetailRow}>
                            <span className={classes.Label}>
                                <MdWork className="mr-2" />Role
                            </span>
                            <span className={classes.Value} title={employee.designation || ''}>
                                {employee.designation || 'Not specified'}
                            </span>
                        </div>

                        {/* Status */}
                
                    </div>
                </div>

                {/* Edit button - only show if onEdit is provided */}
                {onEdit && (
                    <div className="w-full">
                        <button 
                            onClick={handleEdit}
                            className={classes.EditButton}
                        >
                            <FaEdit className="inline mr-2" />
                            Edit Info
                        </button>
                    </div>
                )}
                
                {/* Current user indicator */}
                {isCurrentUser && !onEdit && (
                    <div className="w-full">
                        <div className="bg-green-100 border-4 border-green-500 text-green-700 font-black py-3 px-4 uppercase tracking-wide text-center mt-2 text-sm">
                            <FaUser className="inline mr-2" />
                            Current User
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeCard;
