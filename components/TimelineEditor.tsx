import React, { useState } from 'react';
import { useData } from '../context/DataContext.tsx';
import { TimelineEvent } from '../types.ts';
import Button from './ui/Button.tsx';
import Modal from './ui/Modal.tsx';
import Input from './ui/Input.tsx';
import Textarea from './ui/Textarea.tsx';
import { EditIcon, TrashIcon } from './ui/Icons.tsx';

const TimelineEventForm: React.FC<{ event?: TimelineEvent; onSave: (event: TimelineEvent) => void; onCancel: () => void; }> = ({ event, onSave, onCancel }) => {
  const [formData, setFormData] = useState<TimelineEvent>(event || {
    id: '', year: '', title: '', description: '', icon: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: formData.id || Date.now().toString() });
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-2xl font-bold mb-4">{event ? 'Edit Timeline Event' : 'Add New Event'}</h2>
        <Input label="Year" name="year" value={formData.year} onChange={handleChange} required />
        <Input label="Title" name="title" value={formData.title} onChange={handleChange} required />
        <Textarea label="Description" name="description" value={formData.description} onChange={handleChange} required />
        <Input label="Icon Name" name="icon" value={formData.icon} onChange={handleChange} placeholder="e.g., graduation-cap, code" />
        <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Event</Button>
        </div>
    </form>
  )
}

const TimelineEditor: React.FC = () => {
  const { data, addItem, updateItem, deleteItem, setToast } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TimelineEvent | undefined>(undefined);

  if (!data) {
    return <div>Loading...</div>;
  }
  const { timeline } = data;

  const handleAddClick = () => {
    setEditingEvent(undefined);
    setIsModalOpen(true);
  };

  const handleEditClick = (event: TimelineEvent) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };
  
  const handleDeleteClick = (id: string) => {
      if(window.confirm('Are you sure you want to delete this event?')) {
          deleteItem('timeline', id);
          setToast({ message: 'Timeline event deleted.', type: 'success' });
      }
  }

  const handleSave = (event: TimelineEvent) => {
    const isEditing = !!editingEvent;
    if (isEditing) {
      updateItem('timeline', event);
    } else {
      addItem('timeline', event);
    }
    setToast({ message: `Timeline event ${isEditing ? 'updated' : 'added'}!`, type: 'success' });
    setIsModalOpen(false);
    setEditingEvent(undefined);
  };
  
  const sortedTimeline = [...timeline].sort((a,b) => parseInt(b.year) - parseInt(a.year));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Edit Timeline Section</h2>
        <Button onClick={handleAddClick}>Add Event</Button>
      </div>
      {sortedTimeline.length > 0 ? (
        <div className="space-y-4">
          {sortedTimeline.map(event => (
            <div key={event.id} className="bg-surface rounded-xl shadow-lg p-6 flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">{event.year}</p>
                <h3 className="text-xl font-bold mt-1">{event.title}</h3>
                <p className="text-text-secondary mt-2">{event.description}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0 ml-4">
                <Button variant="outline" size="sm" onClick={() => handleEditClick(event)}><EditIcon /></Button>
                <Button variant="danger" size="sm" onClick={() => handleDeleteClick(event.id)}><TrashIcon /></Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
         <div className="text-center py-12 bg-surface rounded-xl shadow-lg">
          <p className="text-text-secondary">No timeline events yet.</p>
          <p className="text-sm text-text-secondary">Click "Add Event" to get started.</p>
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <TimelineEventForm event={editingEvent} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default TimelineEditor;