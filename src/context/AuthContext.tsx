import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { findUserByEmailAndPassword, type TestUser } from '../testData';


type User = Omit<TestUser,'password'>

type AuthContextType = {
  user: User | null;
  setUser: (u: User | null) => void;
  login:(email:string,password:string)=>Boolean;
  logout:()=>void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Initialize user from localStorage if available
  const [user, setUser] = useState<User | null>(() => {
    const saved = sessionStorage.getItem('currentUser');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const login = (email:string,password:string)=>{
    if (user) {
      console.log('AuthContext - Login attempt failed: User already logged in');
      return false;
    }

    console.log('AuthContext - Login attempt:', { email, password });
    const found = findUserByEmailAndPassword(email,password);
    console.log('AuthContext - User found:', found);
    if(!found) {
      console.log('AuthContext - Login failed: User not found');
      return false;
    }
    const { password: _password, ...publicUser } = found;
    console.log('AuthContext - Setting user:', publicUser);
    setUser(publicUser);
    sessionStorage.setItem('currentUser', JSON.stringify(publicUser));
    console.log('AuthContext - Login successful');
    return true;
  }
  
  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('currentUser');
  }
  return (
    <AuthContext.Provider value={{ user, setUser,login,logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
