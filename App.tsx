import React, { useState, useEffect } from 'react';
import Login from './components/Login.tsx';
import Dashboard from './components/Dashboard.tsx';
import { auth, ADMIN_UID, onAuthStateChanged, signOut } from './lib/firebase.ts';
import { useData } from './context/DataContext.tsx';
import Toast from './components/ui/Toast.tsx';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const { loading: isDataLoading } = useData();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.uid === ADMIN_UID) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const handleLogout = () => {
    signOut(auth).catch((error) => console.error("Logout Error:", error));
  }

  if (isAuthLoading || isDataLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-xl text-text-secondary">Loading Portfolio Manager...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      {isAuthenticated ? <Dashboard onLogout={handleLogout} /> : <Login />}
      <Toast />
    </div>
  );
};

export default App;