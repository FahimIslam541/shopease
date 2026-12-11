import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('shopease_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // ডিফল্ট অ্যাডমিন অ্যাকাউন্ট সেটআপ
  useEffect(() => {
    const existingUsers = JSON.parse(localStorage.getItem('shopease_users')) || [];
    const adminExists = existingUsers.some((u) => u.email === 'admin@shopease.com');

    if (!adminExists) {
      const defaultAdmin = {
        id: 'ADMIN-01',
        name: 'ShopEase Admin',
        email: 'admin@shopease.com',
        password: 'admin123',
        role: 'admin',
      };
      localStorage.setItem('shopease_users', JSON.stringify([defaultAdmin, ...existingUsers]));
    }
  }, []);

  // নতুন ইউজার রেজিস্ট্রেশন
  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('shopease_users')) || [];
    if (users.some((u) => u.email === email)) {
      return { success: false, message: 'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে!' };
    }

    const newUser = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      email,
      password,
      role: 'user',
    };

    localStorage.setItem('shopease_users', JSON.stringify([...users, newUser]));
    setUser(newUser);
    localStorage.setItem('shopease_current_user', JSON.stringify(newUser));
    return { success: true };
  };

  // লগইন ফাংশন (Admin ও User উভয়ের জন্য)
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('shopease_users')) || [];
    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (!foundUser) {
      return { success: false, message: 'ইমেইল বা পাসওয়ার্ড ভুল হয়েছে!' };
    }

    setUser(foundUser);
    localStorage.setItem('shopease_current_user', JSON.stringify(foundUser));
    return { success: true, role: foundUser.role };
  };

  // লগআউট ফাংশন
  const logout = () => {
    setUser(null);
    localStorage.removeItem('shopease_current_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);