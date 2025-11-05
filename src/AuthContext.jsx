
import { createContext, useState, useEffect } from 'react';
import { users as initialUsers } from './data/users'; // Import mock user data

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState(initialUsers);

  useEffect(() => {
    // Check for auth status in localStorage on component mount
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
      const loggedInUser = users.find(u => u.email === userEmail);
      if (loggedInUser) {
        setUser(loggedInUser);
        setIsAuth(true);
      }
    }
    setLoading(false);
  }, [users]);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      setTimeout(() => {
        const foundUser = users.find(
          (u) => u.email === email && u.password === password
        );
        if (foundUser) {
          localStorage.setItem('userEmail', foundUser.email); // Store email instead of mock token
          setUser(foundUser);
          setIsAuth(true);
          setLoading(false);
          resolve();
        } else {
          setLoading(false);
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const register = (userData) => {
     return new Promise((resolve, reject) => {
       const userExists = users.some(u => u.email === userData.email);
       if (userExists) {
         reject(new Error('User with this email already exists.'));
         return;
       }

       const newUser = { ...userData };
       setUsers([...users, newUser]);
       // Log in the new user automatically
       localStorage.setItem('userEmail', newUser.email);
       setUser(newUser);
       setIsAuth(true);
       resolve();
     });
  };

  const logout = () => {
    localStorage.removeItem('userEmail');
    setUser(null);
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuth, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
