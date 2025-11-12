import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { HomeData } from '../types';
import Input from './ui/Input';
import Button from './ui/Button';

const HomeEditor: React.FC = () => {
  const { data, updateData } = useData();
  const [formData, setFormData] = useState<HomeData | null>(null);

  useEffect(() => {
    if (data) {
      setFormData(data.home);
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formData) return;
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev!, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    updateData('home', formData);
    alert('Home section updated successfully!');
  };

  if (!formData) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-text-primary">Edit Home Section</h2>
      <form onSubmit={handleSave} className="p-6 bg-surface rounded-xl shadow-lg space-y-4">
        <Input label="Your Name" name="name" value={formData.name} onChange={handleChange} />
        <Input label="Title" name="title" value={formData.title} onChange={handleChange} />
        <Input label="Subtitle" name="subtitle" value={formData.subtitle} onChange={handleChange} />
        <Input label="Resume URL" name="resumeUrl" value={formData.resumeUrl} onChange={handleChange} />
        <div className="flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  );
};

export default HomeEditor;