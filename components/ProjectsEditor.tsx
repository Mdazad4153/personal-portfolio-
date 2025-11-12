import React, { useState } from 'react';
import { useData } from '../context/DataContext.tsx';
import { Project } from '../types.ts';
import Button from './ui/Button.tsx';
import Modal from './ui/Modal.tsx';
import Input from './ui/Input.tsx';
import Textarea from './ui/Textarea.tsx';
import TagInput from './ui/TagInput.tsx';
import { EditIcon, TrashIcon } from './ui/Icons.tsx';

const ProjectForm: React.FC<{ project?: Project; onSave: (project: Project) => void; onCancel: () => void; }> = ({ project, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Project>(project || {
    id: '', title: '', description: '', imageUrl: '', tags: [], demoUrl: '', repoUrl: '', isFeatured: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleTagsChange = (newTags: string[]) => {
    setFormData(prev => ({ ...prev, tags: newTags }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: formData.id || Date.now().toString() });
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-2xl font-bold mb-4">{project ? 'Edit Project' : 'Add New Project'}</h2>
        <Input label="Title" name="title" value={formData.title} onChange={handleChange} required />
        <Textarea label="Description" name="description" value={formData.description} onChange={handleChange} required />
        <Input label="Image URL" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required />
        <TagInput label="Tags" tags={formData.tags} onTagsChange={handleTagsChange} placeholder="Add a tag and press Enter..."/>
        <Input label="Demo URL" name="demoUrl" value={formData.demoUrl} onChange={handleChange} />
        <Input label="Repo URL" name="repoUrl" value={formData.repoUrl} onChange={handleChange} />
        <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" name="isFeatured" checked={!!formData.isFeatured} onChange={handleChange} className="form-checkbox h-4 w-4 text-primary rounded"/>
            <span>Featured Project</span>
        </label>
        <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Project</Button>
        </div>
    </form>
  )
}

const ProjectsEditor: React.FC = () => {
  const { data, addItem, updateItem, deleteItem, setToast } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);

  if (!data) {
    return <div>Loading...</div>;
  }
  const { projects } = data;

  const handleAddClick = () => {
    setEditingProject(undefined);
    setIsModalOpen(true);
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };
  
  const handleDeleteClick = (id: string) => {
      if(window.confirm('Are you sure you want to delete this project?')) {
          deleteItem('projects', id);
          setToast({ message: 'Project deleted.', type: 'success' });
      }
  }

  const handleSave = (project: Project) => {
    const isEditing = !!editingProject;
    if (isEditing) {
      updateItem('projects', project);
    } else {
      addItem('projects', project);
    }
    setToast({ message: `Project ${isEditing ? 'updated' : 'added'} successfully!`, type: 'success' });
    setIsModalOpen(false);
    setEditingProject(undefined);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Edit Projects Section</h2>
        <Button onClick={handleAddClick}>Add Project</Button>
      </div>
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
            <div key={project.id} className="bg-surface rounded-xl shadow-lg p-6 flex flex-col">
                <img src={project.imageUrl} alt={project.title} className="w-full h-40 object-cover rounded-lg mb-4" />
                <h3 className="text-xl font-bold">{project.title} {project.isFeatured && <span className="text-xs bg-yellow-200 text-yellow-800 font-semibold px-2 py-1 rounded-full ml-2">Featured</span>}</h3>
                <p className="text-text-secondary mt-2 mb-4 text-sm flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => <span key={tag} className="text-xs bg-primary-light text-primary font-medium px-2 py-1 rounded-full">{tag}</span>)}
                </div>
                <div className="flex justify-end gap-2 mt-auto">
                <Button variant="outline" size="sm" onClick={() => handleEditClick(project)}><EditIcon /> Edit</Button>
                <Button variant="danger" size="sm" onClick={() => handleDeleteClick(project.id)}><TrashIcon /> Delete</Button>
                </div>
            </div>
            ))}
        </div>
      ) : (
         <div className="text-center py-12 bg-surface rounded-xl shadow-lg">
          <p className="text-text-secondary">No projects yet.</p>
          <p className="text-sm text-text-secondary">Click "Add Project" to get started.</p>
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ProjectForm project={editingProject} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default ProjectsEditor;