
import React, { useState } from 'react';
import { Section } from '../types';
import Sidebar from './Sidebar';
import HomeEditor from './HomeEditor';
import AboutEditor from './AboutEditor';
import SkillsEditor from './SkillsEditor';
import ProjectsEditor from './ProjectsEditor';
import TimelineEditor from './TimelineEditor';
import ContactEditor from './ContactEditor';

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
