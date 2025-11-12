import React, { createContext, useState, useContext, ReactNode, useEffect, useRef, useCallback } from 'react';
import { PortfolioData } from '../types.ts';
import { initialData } from '../data/mockData.ts';
import { db, ref, set, onValue } from '../lib/firebase.ts';

type SyncStatus = 'idle' | 'syncing' | 'success' | 'error';
export type ToastType = 'success' | 'error';
export interface Toast {
  message: string;
  type: ToastType;
}

interface DataContextType {
  data: PortfolioData | null;
  loading: boolean;
  syncStatus: SyncStatus;
  toast: Toast | null;
  setToast: (toast: Toast | null) => void;
  updateData: (section: keyof PortfolioData, newData: any) => void;
  addItem: <T>(section: keyof PortfolioData, item: T) => void;
  updateItem: <T extends {id: string}>(section: keyof PortfolioData, updatedItem: T) => void;
  deleteItem: (section: keyof PortfolioData, itemId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isInitialLoad, setIsInitialLoad] = useState<boolean>(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [toast, setToast] = useState<Toast | null>(null);
  const debounceTimer = useRef<number | null>(null);

  const syncToFirebase = useCallback(async (dataToSync: PortfolioData) => {
    if (!dataToSync) return;
    setSyncStatus('syncing');
    const portfolioRef = ref(db, 'portfolio');
    try {
      await set(portfolioRef, dataToSync);
      setSyncStatus('success');
    } catch (error) {
      console.error("Firebase sync failed:", error);
      setSyncStatus('error');
      setToast({ message: 'Failed to save changes.', type: 'error' });
    }
  }, []);

  useEffect(() => {
    const portfolioRef = ref(db, 'portfolio');

    const unsubscribe = onValue(portfolioRef, (snapshot) => {
      const dbData = snapshot.val();
      if (dbData) {
        setData(dbData);
      } else {
        set(portfolioRef, initialData);
        setData(initialData);
      }
      setLoading(false);
      setIsInitialLoad(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isInitialLoad) return;

    if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
    }
    
    if (data) {
        setSyncStatus('idle');
        debounceTimer.current = window.setTimeout(() => {
            syncToFirebase(data);
        }, 1500); // Auto-save after 1.5 seconds of inactivity
    }

    return () => {
        if(debounceTimer.current) clearTimeout(debounceTimer.current);
    }
  }, [data, isInitialLoad, syncToFirebase]);

  const updateData = (section: keyof PortfolioData, newData: any) => {
    setData(prev => (prev ? { ...prev, [section]: newData } : null));
  };
  
  const addItem = <T,>(section: keyof PortfolioData, item: T) => {
    setData(prev => {
        if (!prev) return null;
        const sectionData = prev[section];
        if (Array.isArray(sectionData)) {
            return { ...prev, [section]: [...sectionData, item] };
        }
        return prev;
    });
  };
  
  const updateItem = <T extends {id: string},>(section: keyof PortfolioData, updatedItem: T) => {
    setData(prev => {
        if (!prev) return null;
        const sectionData = prev[section];
        if (Array.isArray(sectionData)) {
            const newArray = sectionData.map(item => item.id === updatedItem.id ? updatedItem : item);
            return { ...prev, [section]: newArray };
        }
        return prev;
    });
  };

  const deleteItem = (section: keyof PortfolioData, itemId: string) => {
     setData(prev => {
        if (!prev) return null;
        const sectionData = prev[section];
        if (Array.isArray(sectionData)) {
            const newArray = sectionData.filter(item => item.id !== itemId);
            return { ...prev, [section]: newArray };
        }
        return prev;
    });
  };

  return (
    <DataContext.Provider value={{ data, loading, syncStatus, toast, setToast, updateData, addItem, updateItem, deleteItem }}>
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