import React, { createContext, useState, useContext } from 'react';
import BrickLoader from '../components/ui/BrickLoader';

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [isFirstLogin, setIsFirstLogin] = useState(false);
  const [showLoading, setShowLoading] = useState(false);

  // Check if this is the first login of the session
  // const triggerFirstLoginLoading = () => {
  //   const hasSeenLoading = sessionStorage.getItem('hasSeenLoading');
    
  //   if (!hasSeenLoading) {
  //     setShowLoading(true);
  //     setIsFirstLogin(true);
  //     sessionStorage.setItem('hasSeenLoading', 'true');
      
  //     // Auto-hide after animation completes
  //     setTimeout(() => {
  //       setShowLoading(false);
  //     }, 2800); // Matches animation duration
  //   }
  // };
  const triggerFirstLoginLoading = () => {
  setShowLoading(true);
  setIsFirstLogin(true);
  
  setTimeout(() => {
    setShowLoading(false);
  }, 2200);   // one full build of the square (BrickLoader)
};

  return (
    <LoadingContext.Provider value={{ 
      showLoading, 
      isFirstLogin, 
      triggerFirstLoginLoading 
    }}>
      {children}
      {showLoading && (
        <div data-login-loading className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#f3f4f6] dark:bg-[#111827]"><BrickLoader label="Opening your workspace..." /></div>
      )}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};