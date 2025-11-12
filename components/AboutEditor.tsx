import React from 'react';
import { useData } from '../context/DataContext.tsx';
import { AboutInfo } from '../types.ts';
import Input from './ui/Input.tsx';
import Textarea from './ui/Textarea.tsx';
import Button from './ui/Button.tsx';
import { TrashIcon } from './ui/Icons.tsx';

const AboutEditor: React.FC = () => {
  const { data, updateData } = useData();

  if (!data) {
    return <div>Loading...</div>;
  }
  const { about: formData } = data;

  const handleMainChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updateData('about', { ...formData, [name]: value });
  };

  const handleInfoChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newInfo = [...formData.info];
    newInfo[index] = { ...newInfo[index], [name]: value };
    updateData('about', { ...formData, info: newInfo });
  };
  
  const addInfoItem = () => {
    const newInfoItem: AboutInfo = { id: Date.now().toString(), icon: '', title: '', text: '' };
    updateData('about', { ...formData, info: [...formData.info, newInfoItem] });
  }

  const removeInfoItem = (id: string) => {
    updateData('about', { ...formData, info: formData.info.filter(item => item.id !== id) });
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-text-primary">Edit About Section</h2>
      <div className="p-6 bg-surface rounded-xl shadow-lg space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Main Information</h3>
          <Input label="Image URL" name="imageUrl" value={formData.imageUrl} onChange={handleMainChange} />
          <Textarea label="Description" name="description" value={formData.description} onChange={handleMainChange} rows={4} />
        </div>
        
        <hr className="my-6"/>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Info Cards</h3>
            <Button type="button" onClick={addInfoItem}>Add Info Card</Button>
          </div>
          <div className="space-y-4">
            {formData.info.length > 0 ? formData.info.map((infoItem, index) => (
              <div key={infoItem.id} className="p-4 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4 items-center relative">
                <Input label="Icon Name" name="icon" value={infoItem.icon} onChange={(e) => handleInfoChange(index, e)} placeholder="e.g., course, college"/>
                <Input label="Title" name="title" value={infoItem.title} onChange={(e) => handleInfoChange(index, e)} />
                <Input label="Text" name="text" value={infoItem.text} onChange={(e) => handleInfoChange(index, e)} />
                <button type="button" onClick={() => removeInfoItem(infoItem.id)} className="absolute top-3 right-3 text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100">
                    <TrashIcon />
                </button>
              </div>
            )) : (
              <p className="text-center text-text-secondary py-4">No info cards yet. Click "Add Info Card" to create one.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutEditor;