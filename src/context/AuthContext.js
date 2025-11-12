import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // In a real app, this would check localStorage/sessionStorage on load
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock function to simulate a login API call
  const login = async (email, password) => {
    setIsLoading(true);
    // 💡 In a real app, you'd make an API call here.
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    
    // Mock user check (very basic)
    if (email === 'user@example.com' && password === 'password') {
      const mockUser = { id: 1, email, name: 'John Doe' };
      setUser(mockUser);
      setIsLoading(false);
      return { success: true, user: mockUser };
    } else {
      setIsLoading(false);
      return { success: false, message: 'Invalid credentials' };
    }
  };

  const register = async (name, email, password) => {
      // 💡 In a real app, you'd send registration data to the backend.
      await new Promise(resolve => setTimeout(resolve, 1000));
      // For this example, we'll auto-login the user after 'successful' registration
      const newUser = { id: 2, email, name };
      setUser(newUser);
      return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null); // Clear the user state
    // 💡 In a real app, you'd also clear tokens from storage
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};