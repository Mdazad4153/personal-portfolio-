import React from 'react';
import { useData } from '../context/DataContext';
import { SkillCategory, Skill } from '../types';
import Button from './ui/Button';
import { TrashIcon } from './ui/Icons';

const SkillsEditor: React.FC = () => {
  const { data, updateData } = useData();

  if (!data) {
    return <div>Loading...</div>;
  }
  
  const { skills: skillCategories } = data;

  const handleCategoryNameChange = (catIndex: number, newName: string) => {
    const newCategories = [...skillCategories];
    newCategories[catIndex].name = newName;
    updateData('skills', newCategories);
  };

  const handleSkillChange = (catIndex: number, skillIndex: number, updatedSkill: Partial<Skill>) => {
    const newCategories = [...skillCategories];
    newCategories[catIndex].skills[skillIndex] = { ...newCategories[catIndex].skills[skillIndex], ...updatedSkill };
    updateData('skills', newCategories);
  };
  
  const addCategory = () => {
    const newCategory: SkillCategory = { id: Date.now().toString(), name: "New Category", skills: [] };
    updateData('skills', [...skillCategories, newCategory]);
  };
  
  const removeCategory = (id: string) => {
    updateData('skills', skillCategories.filter(cat => cat.id !== id));
  };
  
  const addSkill = (catIndex: number) => {
    const newSkill: Skill = { id: Date.now().toString(), name: 'New Skill' };
    const newCategories = [...skillCategories];
    newCategories[catIndex].skills.push(newSkill);
    updateData('skills', newCategories);
  };
  
  const removeSkill = (catIndex: number, skillId: string) => {
    const newCategories = [...skillCategories];
    newCategories[catIndex].skills = newCategories[catIndex].skills.filter(skill => skill.id !== skillId);
    updateData('skills', newCategories);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Edit Skills Section</h2>
        <Button onClick={addCategory}>Add Category</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {skillCategories.map((category, catIndex) => (
          <div key={category.id} className="p-6 bg-surface rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <input
                type="text"
                value={category.name}
                onChange={(e) => handleCategoryNameChange(catIndex, e.target.value)}
                className="text-lg font-semibold bg-transparent border-b-2 border-gray-200 focus:border-primary focus:outline-none w-full"
              />
              <button onClick={() => removeCategory(category.id)} className="ml-4 text-red-500 hover:text-red-700">
                <TrashIcon />
              </button>
            </div>
            <div className="space-y-3">
              {category.skills.map((skill, skillIndex) => (
                <div key={skill.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange(catIndex, skillIndex, { name: e.target.value })}
                    className="flex-grow p-2 border rounded-md"
                  />
                  <label className="flex items-center space-x-2 text-sm">
                    <input
                      type="checkbox"
                      checked={!!skill.isLearning}
                      onChange={(e) => handleSkillChange(catIndex, skillIndex, { isLearning: e.target.checked })}
                      className="form-checkbox h-4 w-4 text-primary rounded"
                    />
                    <span>Learning</span>
                  </label>
                  <button onClick={() => removeSkill(catIndex, skill.id)} className="text-red-500 hover:text-red-700">
                    <TrashIcon />
                  </button>
                </div>
              ))}
              <Button onClick={() => addSkill(catIndex)} variant="outline" size="sm">Add Skill</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsEditor;