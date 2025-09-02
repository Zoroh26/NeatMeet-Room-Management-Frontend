import React, { useState } from "react";
import { FaUser, FaEnvelope, FaIdCard, FaEye, FaArrowLeft, FaUserTie } from 'react-icons/fa';
import { MdWork, MdGroup, MdCheckCircle } from 'react-icons/md';
import type { Employee } from '../types/index';

interface EmployeeCardProps {
    employee: Employee;
    onFlip?: (employee: Employee) => void;
}

const classes = {
    // Container
    CardContainer: 'w-[320px] h-[450px] perspective-[1000px] group relative',
    CardInner: 'relative w-full h-full transition-transform duration-500 transform-style-preserve-3d',
    
    // Card sides
    CardFront: 'absolute w-full h-full bg-white border-4 border-black rounded-none shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-300 flex flex-col justify-between p-6 backface-hidden group-hover:translate-x-1 group-hover:-translate-y-1',
    CardBack: 'absolute w-full h-full bg-red-50 border-4 border-black rounded-none shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-300 flex flex-col justify-between p-6 backface-hidden rotate-y-180',
    
    // Avatar
    AvatarContainer: 'flex justify-center mb-6',
    Avatar: 'w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 border-4 border-black rounded-none flex items-center justify-center text-white shadow-[4px_4px_0px_0px_#000] transform rotate-3 hover:rotate-6 transition-transform duration-200',
    BackAvatar: 'w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 border-4 border-black rounded-none flex items-center justify-center text-white shadow-[4px_4px_0px_0px_#000] transform -rotate-2',
    
    // Role badge
    RoleBadgeContainer: 'flex justify-center mb-6',
    RoleBadge: 'bg-blue-400 text-black px-6 py-2 border-3 border-black font-black text-sm uppercase tracking-wider transform -rotate-1 shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-200',
    AdminBadge: 'bg-red-400 text-white px-6 py-2 border-3 border-black font-black text-sm uppercase tracking-wider transform rotate-1 shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-200',
    
    // Details
    DetailsContainer: 'flex-1 space-y-3 mb-6',
    DetailRow: 'flex justify-between items-center py-3 border-b-3 border-black last:border-b-0 bg-gray-50 px-4 hover:bg-gray-100 transition-colors duration-200',
    Label: 'text-black text-xs font-black uppercase tracking-widest flex items-center',
    Value: 'text-black text-sm font-bold text-right max-w-[160px] truncate',
    
    // Buttons
    ActionButton: 'w-full bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-4 px-4 uppercase tracking-wide transition-all duration-200 shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-red-400',
    BackButton: 'w-full bg-gray-600 hover:bg-gray-700 border-4 border-black text-white font-black py-4 px-4 uppercase tracking-wide transition-all duration-200 shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gray-400',
    
    // Back side
    BackTitle: 'text-xl font-black text-black text-center mb-6 uppercase tracking-wider bg-white border-3 border-black px-4 py-2 transform rotate-1 shadow-[3px_3px_0px_0px_#000]',
    
    // Decorative elements
    DecorativeShape1: 'absolute -top-2 -right-2 w-8 h-8 bg-red-400 border-2 border-black transform rotate-45 opacity-80',
    DecorativeShape2: 'absolute -bottom-2 -left-2 w-6 h-6 bg-blue-400 border-2 border-black rounded-full opacity-70',
    DecorativeShape3: 'absolute top-4 left-4 w-4 h-8 bg-yellow-400 border-2 border-black transform -rotate-12 opacity-60',
};

const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, onFlip }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    // Event handler that calls parent function
    const handleFlip = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        
        const newFlipState = !isFlipped;
        setIsFlipped(newFlipState);
        
        // Call parent's event function if provided
        if (onFlip) {
           
            onFlip(employee);
        }
    };

    return (
        <div className={classes.CardContainer}>
            {/* Decorative elements */}
            <div className={classes.DecorativeShape1}></div>
            <div className={classes.DecorativeShape2}></div>
            <div className={classes.DecorativeShape3}></div>
            
            <div 
                className={classes.CardInner}
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
                
                {/* FRONT SIDE */}
                <div className={classes.CardFront}>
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
                                    <><FaUserTie className="inline mr-2" />{employee.role}</> : 
                                    <><FaUser className="inline mr-2" />{employee.role}</>
                                }
                            </span>
                        </div>

                        {/* Employee details */}
                        <div className={classes.DetailsContainer}>
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <FaUser className="mr-2" />Name
                                </span>
                                <span className={classes.Value}>{employee.name}</span>
                            </div>
                            
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <MdWork className="mr-2" />Role
                                </span>
                                <span className={classes.Value}>{employee.designation}</span>
                            </div>
                            
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <MdGroup className="mr-2" />Team
                                </span>
                                <span className={classes.Value}>{employee.department}</span>
                            </div>
                        </div>
                    </div>

                    {/* Flip button */}
                    <div className="w-full">
                        <button 
                            onClick={handleFlip}
                            className={classes.ActionButton}
                        >
                            <FaEye className="inline mr-2" />
                            View Details
                        </button>
                    </div>
                </div>

                {/* BACK SIDE */}
                <div className={classes.CardBack}>
                    <div className="flex-1">
                        <h3 className={classes.BackTitle}>
                            <FaIdCard className="inline mr-2" />
                            Contact Info
                        </h3>

                        <div className={classes.AvatarContainer}>
                            <div className={classes.BackAvatar}>
                                <FaUser className="text-2xl" />
                            </div>
                        </div>

                        <div className={classes.DetailsContainer}>
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <FaIdCard className="mr-2" />ID
                                </span>
                                <span className={classes.Value}>{employee.id}</span>
                            </div>
                            
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <FaEnvelope className="mr-2" />Email
                                </span>
                                <span className={classes.Value} title={employee.email}>
                                    {employee.email.length > 20 ? employee.email.substring(0, 17) + '...' : employee.email}
                                </span>
                            </div>
                            
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <MdCheckCircle className="mr-2" />Status
                                </span>
                                <span className="text-green-700 text-sm font-black uppercase bg-green-200 px-3 py-1 border-2 border-black transform rotate-1 shadow-[2px_2px_0px_0px_#000]">
                                    Active
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Back button */}
                    <div className="w-full">
                        <button 
                            onClick={handleFlip}
                            className={classes.BackButton}
                        >
                            <FaArrowLeft className="inline mr-2" />
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeCard;
