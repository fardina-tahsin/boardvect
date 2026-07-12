'use client';

import { useState, useEffect } from 'react';
import { Task, TaskPriority } from '@/types/task';
import { useDateStore } from '@/store/date-store';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (t: Omit<Task, 'id'>) => void;
  onUpdate?: (id: string, t: Omit<Task, 'id'>) => void;
  editingTask?: Task | null;
}

export default function TaskModal({ isOpen, onClose, onSubmit, onUpdate, editingTask }: TaskModalProps) {
  const { selectedDate } = useDateStore();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('');
  const [dueDate, setDueDate] = useState(selectedDate);
  const [tags, setTags] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setPriority(editingTask.priority);
      setDueDate(editingTask.due_date);
      setTags(editingTask.tags.join(' '));
    } else {
      setTitle('');
      setPriority('');
      setDueDate(selectedDate);
      setTags('');
    }
  }, [editingTask, isOpen, selectedDate]);

  const handleCommit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const data = { 
      title, 
      priority, 
      status: (editingTask?.status || 'TODO') as Task['status'], 
      due_date: dueDate, 
      tags: tags.split(' ').filter(Boolean)
    };
    if (editingTask && onUpdate) {
      onUpdate(editingTask.id, data);
    } else {
      onSubmit(data);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editingTask ? 'Edit Task' : 'New Task'}>
      <form onSubmit={handleCommit} className="space-y-4">
        
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-solar-flare mb-1.5">
            Title
          </label>
          <input 
            type="text" 
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            placeholder="Write a task..."
            className="w-full rounded-lg border border-dark-sapphire bg-glaucous-blue px-3 py-2 text-xs text-canvas font-bold outline-none focus:border-solar-flare transition-colors"
            required 
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-solar-flare mb-1.5">
            Priority
          </label>
          <select value={priority} onChange={e => setPriority(e.target.value as TaskPriority)} className="w-full rounded-lg border border-dark-sapphire bg-glaucous-blue px-3 py-2 text-xs text-canvas font-bold outline-none">
            <option value="">None</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-solar-flare mb-1.5">
            Due Date
          </label>
          <input type="date" value={dueDate} onChange={e => e.target.value && setDueDate(e.target.value)} className="w-full rounded-lg border border-dark-sapphire bg-glaucous-blue px-3 py-2 text-xs text-canvas font-bold outline-none scheme-dark" />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-solar-flare mb-1.5">
            Tags
          </label>
          <input 
            type="text" 
            value={tags} 
            onChange={e => setTags(e.target.value)} 
            placeholder="tag1 tag2 tag3"
            className="w-full rounded-lg border border-dark-sapphire bg-glaucous-blue px-3 py-2 text-xs text-canvas font-bold outline-none focus:border-solar-flare transition-colors"
          />
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-glaucous-light">
          <Button type="button" variant="secondary" onClick={onClose}>CANCEL</Button>
          <Button type="submit">{editingTask ? 'UPDATE' : 'SAVE'}</Button>
        </div>
      </form>
    </Modal>
  );
}
