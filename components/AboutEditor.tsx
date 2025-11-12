import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { AboutData, AboutInfo } from '../types';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Button from './ui/Button';
import { TrashIcon } from './ui/Icons';

const AboutEditor: React.FC = () => {
  const { data, updateData } = useData();
  const [formData, setFormData] = useState<AboutData | null>(null);

  useEffect(() => {
    if (data) {
      setFormData(data.about);
    }
  }, [data]);

  if (!formData) {
    return <div>Loading...</div>;
  }

  const handleMainChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev!, [name]: value }));
  };

  const handleInfoChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newInfo = [...formData.info];
    newInfo[index] = { ...newInfo[index], [name]: value };
    setFormData(prev => ({ ...prev!, info: newInfo }));
  };
  
  const addInfoItem = () => {
    const newInfoItem: AboutInfo = { id: Date.now().toString(), icon: '', title: '', text: '' };
    setFormData(prev => ({...prev!, info: [...prev!.info, newInfoItem]}));
  }

  const removeInfoItem = (id: string) => {
    setFormData(prev => ({...prev!, info: prev!.info.filter(item => item.id !== id)}));
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    updateData('about', formData);
    alert('About section updated!');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-text-primary">Edit About Section</h2>
      <form onSubmit={handleSave} className="p-6 bg-surface rounded-xl shadow-lg space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Main Information</h3>
          <Input label="Image URL" name="imageUrl" value={formData.imageUrl} onChange={handleMainChange} />
          <Textarea label="Description" name="description" value={formData.description} onChange={handleMainChange} rows={4} />
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Info Cards</h3>
            <Button type="button" onClick={addInfoItem}>Add Info Card</Button>
          </div>
          <div className="space-y-4">
            {formData.info.map((infoItem, index) => (
              <div key={infoItem.id} className="p-4 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                <Input label="Icon Name" name="icon" value={infoItem.icon} onChange={(e) => handleInfoChange(index, e)} placeholder="e.g., course, college"/>
                <Input label="Title" name="title" value={infoItem.title} onChange={(e) => handleInfoChange(index, e)} />
                <Input label="Text" name="text" value={infoItem.text} onChange={(e) => handleInfoChange(index, e)} />
                <button type="button" onClick={() => removeInfoItem(infoItem.id)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <TrashIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  );
};

export default AboutEditor;