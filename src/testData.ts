export type TestUser = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
  password: string;
};

export const testUsers: TestUser[] = [
  { id: 'EMP001', name: 'John Doe', email: 'john@neatmeet.com', role: 'employee', password: 'employee123' },
  { id: 'EMP002', name: 'Jane', email: 'jane@neatmeet.com', role: 'admin', password: 'admin123' }
];

export const findUserByEmailAndPassword = (email: string, password: string) =>
  testUsers.find(u => u.email === email && u.password === password) ?? null;