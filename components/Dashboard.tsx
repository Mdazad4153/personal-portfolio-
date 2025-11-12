import React, { useState } from 'react';
import { Section } from '../types.ts';
import Sidebar from './Sidebar.tsx';
import HomeEditor from './HomeEditor.tsx';
import AboutEditor from './AboutEditor.tsx';
import SkillsEditor from './SkillsEditor.tsx';
import ProjectsEditor from './ProjectsEditor.tsx';
import TimelineEditor from './TimelineEditor.tsx';
import ContactEditor from './ContactEditor.tsx';

interface DashboardProps {
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState<Section>('Home');

  const renderSection = () => {
    switch (activeSection) {
      case 'Home':
        return <HomeEditor />;
      case 'About':
        return <AboutEditor />;
      case 'Skills':
        return <SkillsEditor />;
      case 'Projects':
        return <ProjectsEditor />;
      case 'Timeline':
        return <TimelineEditor />;
      case 'Contact':
        return <ContactEditor />;
      default:
        return <HomeEditor />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onLogout={onLogout} />
      <main className="flex-1 p-4 sm:p-6 lg:p-10">
        {renderSection()}
      </main>
    </div>
  );
};

export default Dashboard;