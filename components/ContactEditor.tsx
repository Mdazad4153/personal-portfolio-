import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { ContactData, SocialLink } from '../types';
import Input from './ui/Input';
import Button from './ui/Button';
import { TrashIcon } from './ui/Icons';

const ContactEditor: React.FC = () => {
  const { data, updateData } = useData();
  const [formData, setFormData] = useState<ContactData | null>(null);

  useEffect(() => {
    if (data) {
      setFormData(data.contact);
    }
  }, [data]);

  if (!formData) {
    return <div>Loading...</div>
  }

  const handleMainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev!, [name]: value }));
  };
  
  const handleSocialChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newSocials = [...formData.socials];
    newSocials[index] = { ...newSocials[index], [name]: value };
    setFormData(prev => ({ ...prev!, socials: newSocials }));
  };

  const addSocial = () => {
    const newSocial: SocialLink = { id: Date.now().toString(), name: '', url: '', icon: '' };
    setFormData(prev => ({...prev!, socials: [...prev!.socials, newSocial]}));
  };

  const removeSocial = (id: string) => {
    setFormData(prev => ({...prev!, socials: prev!.socials.filter(s => s.id !== id)}));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    updateData('contact', formData);
    alert('Contact section updated!');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-text-primary">Edit Contact Section</h2>
      <form onSubmit={handleSave} className="p-6 bg-surface rounded-xl shadow-lg space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact Email</h3>
          <Input label="Email Address" name="email" value={formData.email} onChange={handleMainChange} />
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Social Links</h3>
            <Button type="button" onClick={addSocial}>Add Social Link</Button>
          </div>
          <div className="space-y-4">
            {formData.socials.map((social, index) => (
              <div key={social.id} className="p-4 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                <Input label="Name" name="name" value={social.name} onChange={(e) => handleSocialChange(index, e)} placeholder="e.g., GitHub" />
                <Input label="URL" name="url" value={social.url} onChange={(e) => handleSocialChange(index, e)} />
                <Input label="Icon Name" name="icon" value={social.icon} onChange={(e) => handleSocialChange(index, e)} placeholder="e.g., github, linkedin" />
                 <button type="button" onClick={() => removeSocial(social.id)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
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

export default ContactEditor;