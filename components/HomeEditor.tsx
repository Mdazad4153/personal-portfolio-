import React from 'react';
import { useData } from '../context/DataContext.tsx';
import Input from './ui/Input.tsx';

const HomeEditor: React.FC = () => {
  const { data, updateData } = useData();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!data) return;
    const { name, value } = e.target;
    updateData('home', { ...data.home, [name]: value });
  };

  if (!data) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-text-primary">Edit Home Section</h2>
      <div className="p-6 bg-surface rounded-xl shadow-lg space-y-6">
        <Input label="Your Name" name="name" value={data.home.name} onChange={handleChange} />
        <Input label="Title" name="title" value={data.home.title} onChange={handleChange} />
        <Input label="Subtitle" name="subtitle" value={data.home.subtitle} onChange={handleChange} />
        <Input label="Resume URL" name="resumeUrl" value={data.home.resumeUrl} onChange={handleChange} />
      </div>
    </div>
  );
};

export default HomeEditor;