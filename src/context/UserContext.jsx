import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('voting_user_data');
    return saved ? JSON.parse(saved) : {
      country: 'India',
      state: '',
      age: 18,
      citizenship: true,
      isRegistered: false,
      language: 'en'
    };
  });

  useEffect(() => {
    localStorage.setItem('voting_user_data', JSON.stringify(userData));
  }, [userData]);

  const updateUserData = (newData) => {
    setUserData(prev => ({ ...prev, ...newData }));
  };

  return (
    <UserContext.Provider value={{ userData, updateUserData }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
