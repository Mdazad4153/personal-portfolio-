import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { PortfolioData } from '../types';
import { initialData } from '../data/mockData';
import { db, ref, set, onValue } from '../lib/firebase';

interface DataContextType {
  data: PortfolioData | null;
  loading: boolean;
  isSyncing: boolean;
  updateData: (section: keyof PortfolioData, newData: any) => void;
  addItem: <T>(section: keyof PortfolioData, item: T) => void;
  updateItem: <T extends {id: string}>(section: keyof PortfolioData, updatedItem: T) => void;
  deleteItem: (section: keyof PortfolioData, itemId: string) => void;
  syncToFirebase: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  useEffect(() => {
    const portfolioRef = ref(db, 'portfolio');

    const unsubscribe = onValue(portfolioRef, (snapshot) => {
      const dbData = snapshot.val();
      if (dbData) {
        setData(dbData);
      } else {
        // If no data exists, initialize it with mock data
        set(portfolioRef, initialData);
        setData(initialData);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateData = (section: keyof PortfolioData, newData: any) => {
    if (!data) return;
    setData(prev => ({...prev!, [section]: newData }));
  };
  
  const addItem = <T,>(section: keyof PortfolioData, item: T) => {
    if (!data) return;
    const sectionData = data[section];
    if (Array.isArray(sectionData)) {
      const newArray = [...sectionData, item];
      updateData(section, newArray);
    }
  };
  
  const updateItem = <T extends {id: string},>(section: keyof PortfolioData, updatedItem: T) => {
    if (!data) return;
    const sectionData = data[section];
    if (Array.isArray(sectionData)) {
      const newArray = sectionData.map(item => item.id === updatedItem.id ? updatedItem : item);
      updateData(section, newArray);
    }
  };

  const deleteItem = (section: keyof PortfolioData, itemId: string) => {
     if (!data) return;
     const sectionData = data[section];
     if (Array.isArray(sectionData)) {
      const newArray = sectionData.filter(item => item.id !== itemId);
      updateData(section, newArray);
     }
  };

  const syncToFirebase = async () => {
    if (!data) {
        alert('No data to sync.');
        return;
    }
    setIsSyncing(true);
    const portfolioRef = ref(db, 'portfolio');
    try {
        await set(portfolioRef, data);
        alert('✅ Data synced to Firebase successfully!');
    } catch (error) {
        console.error("Firebase sync failed:", error);
        alert('❌ Failed to sync data. Check the console for errors.');
    } finally {
        setIsSyncing(false);
    }
  };

  return (
    <DataContext.Provider value={{ data, loading, isSyncing, updateData, addItem, updateItem, deleteItem, syncToFirebase }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
