import React from 'react';
import { useData } from '../context/DataContext.tsx';
import { SocialLink } from '../types.ts';
import Input from './ui/Input.tsx';
import Button from './ui/Button.tsx';
import { TrashIcon } from './ui/Icons.tsx';

const ContactEditor: React.FC = () => {
  const { data, updateData } = useData();

  if (!data) {
    return <div>Loading...</div>
  }
  
  const { contact: formData } = data;

  const handleMainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateData('contact', { ...formData, [name]: value });
  };
  
  const handleSocialChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newSocials = [...formData.socials];
    newSocials[index] = { ...newSocials[index], [name]: value };
    updateData('contact', { ...formData, socials: newSocials });
  };

  const addSocial = () => {
    const newSocial: SocialLink = { id: Date.now().toString(), name: '', url: '', icon: '' };
    updateData('contact', { ...formData, socials: [...formData.socials, newSocial]});
  };

  const removeSocial = (id: string) => {
    updateData('contact', { ...formData, socials: formData.socials.filter(s => s.id !== id)});
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-text-primary">Edit Contact Section</h2>
      <div className="p-6 bg-surface rounded-xl shadow-lg space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact Email</h3>
          <Input label="Email Address" name="email" value={formData.email} onChange={handleMainChange} />
        </div>
        
        <hr className="my-6"/>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Social Links</h3>
            <Button type="button" onClick={addSocial}>Add Social Link</Button>
          </div>
          <div className="space-y-4">
            {formData.socials.map((social, index) => (
              <div key={social.id} className="p-4 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4 items-center relative">
                <Input label="Name" name="name" value={social.name} onChange={(e) => handleSocialChange(index, e)} placeholder="e.g., GitHub" />
                <Input label="URL" name="url" value={social.url} onChange={(e) => handleSocialChange(index, e)} />
                <Input label="Icon Name" name="icon" value={social.icon} onChange={(e) => handleSocialChange(index, e)} placeholder="e.g., github, linkedin" />
                 <button type="button" onClick={() => removeSocial(social.id)} className="absolute top-3 right-3 text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100">
                    <TrashIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactEditor;