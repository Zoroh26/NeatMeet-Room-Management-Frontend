import React from "react";
import EmployeeCard from '../components/EmployeeCard';
import type { Employee } from '../types/index';

const classes = {
    Container: 'min-h-screen bg-white border-b-8 border-black relative overflow-hidden',
    BackgroundElements: 'absolute inset-0 pointer-events-none',
    BgSquare1: 'absolute top-20 left-10 w-16 h-16 bg-red-500 border-4 border-black transform rotate-45 opacity-30',
    BgSquare2: 'absolute bottom-40 right-20 w-12 h-12 bg-red-500 border-4 border-black transform -rotate-12 opacity-20',
    BgTriangle: 'absolute top-40 right-40 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[40px] border-b-red-500 opacity-25',
    Content: 'container mx-auto px-6 py-16 relative z-10',
    Header: 'flex flex-col max-w-[700px] text-center mb-16 mx-auto',
    Title: 'text-6xl font-black text-black mb-6 uppercase tracking-widest relative inline-block mb-4 flex- flex-col gap-4',
    TitleUnderline: 'absolute -bottom-4 left-0 w-full h-4 bg-red-500 border-2 border-black transform -skew-x-12 mt-4',
    Subtitle: 'text-xl font-bold text-black uppercase tracking-wide bg-red-500 text-white border-4 border-black px-6 py-3 inline-block transform rotate-1 shadow-[6px_6px_0px_0px_#000] relative',
    Grid: 'max-w-[1200px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16 justify-items-center mx-auto',
};

// Sample data
const employeesData: Employee[] = [
    {
        id: 'EMP001',
        name: 'John Doe',
        email: 'john.doe@neatmeet.com',
        designation: 'Senior Software Engineer',
        role: 'employee',
        department: 'Engineering'
    },
    {
        id: 'EMP002',
        name: 'Jane Smith',
        email: 'jane.smith@neatmeet.com',
        designation: 'Product Manager',
        role: 'admin',
        department: 'Product'
    },
    {
        id: 'EMP003',
        name: 'Rohith',
        email: 'rohith@neatmeet.com',
        designation: 'UI/UX Designer',
        role: 'employee',
        department: 'Design'
    },
    {
        id: 'EMP004',
        name: 'Sarah Wilson',
        email: 'sarah.wilson@neatmeet.com',
        designation: 'HR Manager',
        role: 'admin',
        department: 'Human Resources'
    },
    {
        id: 'EMP005',
        name: 'Mike Johnson',
        email: 'mike.johnson@neatmeet.com',
        designation: 'DevOps Engineer',
        role: 'employee',
        department: 'Engineering'
    },
    {
        id: 'EMP006',
        name: 'Emily Davis',
        email: 'emily.davis@neatmeet.com',
        designation: 'Marketing Specialist',
        role: 'employee',
        department: 'Marketing'
    }
];

const Employees: React.FC = () => {
    
 
    const handleEmployeeFlip = (employee: Employee, ) => {
        console.log(`
🔄 Employee :
  Name: ${employee.name}
  ID: ${employee.id}
  Email: ${employee.email}
  Designation: ${employee.designation}
  Role: ${employee.role}
  Department: ${employee.department}
  Timestamp: ${new Date().toISOString()}
`);
    };

    return (
        <div className={classes.Container}>
           
            <div className={classes.BackgroundElements}>
                <div className={classes.BgSquare1}></div>
                <div className={classes.BgSquare2}></div>
                <div className={classes.BgTriangle}></div>
            </div>
            
            <div className={classes.Content}>
            
                <div className={classes.Header}>
                    <h1 className={classes.Title}>
                        Our Team
                        <div className={classes.TitleUnderline}></div>
                    </h1>
                    <p className={classes.Subtitle}>
                        Meet The Amazing People Behind NeatMeet
                    </p>
                </div>

                <div className={classes.Grid}>
                
                    {employeesData.map((employee) => (
                        <EmployeeCard 
                            key={employee.id}
                            employee={employee}
                            onFlip={handleEmployeeFlip}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Employees;
