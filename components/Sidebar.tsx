import React from 'react';
import { Section } from '../types.ts';
import { useData } from '../context/DataContext.tsx';
import { HomeIcon, UserIcon, CodeIcon, BriefcaseIcon, ClockIcon, MailIcon, LogoutIcon, CloudUploadIcon, CheckCircleIcon, AlertTriangleIcon, SpinnerIcon } from './ui/Icons.tsx';

interface SidebarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  onLogout: () => void;
}

const sections: { name: Section; icon: React.ReactNode }[] = [
  { name: 'Home', icon: <HomeIcon /> },
  { name: 'About', icon: <UserIcon /> },
  { name: 'Skills', icon: <CodeIcon /> },
  { name: 'Projects', icon: <BriefcaseIcon /> },
  { name: 'Timeline', icon: <ClockIcon /> },
  { name: 'Contact', icon: <MailIcon /> },
];


const SyncStatusIndicator: React.FC = () => {
    const { syncStatus } = useData();

    const statusMap = {
        idle: { icon: <CloudUploadIcon />, text: 'Ready to sync', color: 'text-text-secondary' },
        syncing: { icon: <SpinnerIcon />, text: 'Syncing...', color: 'text-primary' },
        success: { icon: <CheckCircleIcon />, text: 'All changes saved', color: 'text-green-500' },
        error: { icon: <AlertTriangleIcon />, text: 'Sync Error', color: 'text-red-500' },
    };
    
    const { icon, text, color } = statusMap[syncStatus];

    return (
        <div className={`flex items-center w-full p-3 rounded-lg ${color} transition-colors`}>
            {icon}
            <span className="hidden md:inline ml-4 font-medium">{text}</span>
        </div>
    );
};


const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, onLogout }) => {
  return (
    <aside className="w-16 md:w-64 bg-surface shadow-md flex flex-col transition-all duration-300">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl md:text-2xl font-bold text-primary">MD Azad.</h1>
        <span className="hidden md:inline text-sm text-text-secondary">Admin</span>
      </div>
      <nav className="flex-1 mt-4">
        <ul>
          {sections.map(({ name, icon }) => (
            <li key={name} className="px-2">
              <button
                onClick={() => setActiveSection(name)}
                className={`flex items-center w-full p-3 my-1 rounded-lg transition-colors ${
                  activeSection === name
                    ? 'bg-primary-light text-primary'
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                {icon}
                <span className="hidden md:inline ml-4 font-medium">{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-2 border-t border-gray-200 space-y-2">
        <SyncStatusIndicator />
        <button
            onClick={onLogout}
            className="flex items-center w-full p-3 rounded-lg transition-colors text-text-secondary hover:bg-gray-100"
        >
            <LogoutIcon />
            <span className="hidden md:inline ml-4 font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;