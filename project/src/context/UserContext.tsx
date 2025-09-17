import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FarmDetails {
  district: string;
  region: string;
  tehsil: string;
  village: string;
  farmSize: number;
  soilType: string;
  irrigationType: string;
  currentCrops: string[];
  farmingExperience: number;
}

interface User {
  id: string;
  name: string;
  phoneNumber: string;
  email: string;
  language: 'english' | 'marathi';
  farmDetails: FarmDetails;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  language: 'english' | 'marathi';
  setLanguage: (language: 'english' | 'marathi') => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>({
    id: '1',
    name: 'राम पाटील',
    phoneNumber: '+91 9876543210',
    email: 'ram.patil@example.com',
    language: 'marathi',
    farmDetails: {
      district: 'Nagpur',
      region: 'Vidarbha',
      tehsil: 'Kamptee',
      village: 'Saoner',
      farmSize: 5.5,
      soilType: 'Black Cotton Soil',
      irrigationType: 'Rainfed',
      currentCrops: ['Cotton', 'Soybean'],
      farmingExperience: 15
    }
  });
  
  const [language, setLanguage] = useState<'english' | 'marathi'>('english');

  return (
    <UserContext.Provider value={{ user, setUser, language, setLanguage }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}