import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  cedula: string;
  nombre: string;
}

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (cedula: string, password: string) => boolean;
  register: (cedula: string, nombre: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface StoredUser extends User {
  password: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<StoredUser[]>([]);

  const register = (cedula: string, nombre: string, password: string): boolean => {
    if (users.find(u => u.cedula === cedula)) {
      return false; // Usuario ya existe
    }
    
    const newUser: StoredUser = { cedula, nombre, password };
    setUsers([...users, newUser]);
    return true;
  };

  const login = (cedula: string, password: string): boolean => {
    const foundUser = users.find(u => u.cedula === cedula && u.password === password);
    if (foundUser) {
      setUser({ cedula: foundUser.cedula, nombre: foundUser.nombre });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, users, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
