export interface Employee {
  id: string;
  name: string;
  email: string;
  designation: string;
  role: 'employee' | 'admin';
  department: string;
}

export interface Room {
  id: string;
  name: string;
  location: string;
  capacity: number;
  amenities: string[];
  status: 'available' | 'maintenance' | 'unavailable';
  description: string;
}
