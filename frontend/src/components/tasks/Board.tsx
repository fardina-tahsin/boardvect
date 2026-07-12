'use client';

import { useState, useEffect, useCallback } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useDateStore } from '@/store/date-store';
import { Task, TaskStatus } from '@/types/task';
import { taskService } from '@/services/task.service';
import Column from './Column';
import Button from '../ui/Button';
import TaskModal from './TaskModal';
import { Plus } from 'lucide-react';

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'TODO', title: 'To Do' },
  { id: 'IN_PROGRESS', title: 'In Progress' },
  { id: 'DONE', title: 'Done' }
];

export default function Board() {
  const { selectedDate } = useDateStore();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskService.fetchByDate(selectedDate);
      setTasks(data.map(t => ({ ...t, id: String(t.id) })));
    } catch {
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [selectedDate]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const onDragEnd = async (result: DropResult) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    const newStatus = destination.droppableId as TaskStatus;
    setTasks(prev => prev.map(t => t.id === draggableId ? { ...t, status: newStatus } : t));

    try {
      await taskService.update(draggableId, { status: newStatus });
    } catch {
      fetchTasks();
    }
  };

  const handleDelete = async (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    try {
      await taskService.remove(id);
    } catch {
      fetchTasks();
    }
  };

  const handleCreate = async (data: Omit<Task, 'id'>) => {
    try {
      const created = await taskService.create(data);
      setTasks(prev => [...prev, { ...created, id: String(created.id) }]);
    } catch {
      fetchTasks();
    }
  };

  const handleUpdate = async (id: string, data: Omit<Task, 'id'>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    try {
      await taskService.update(id, data);
    } catch {
      fetchTasks();
    }
  };

  const openCreate = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-black uppercase text-dark-sapphire/75 tracking-tight">
            Workspace Pipeline
          </h2>
          <p className="text-xs text-sapphire-deep/75">
            Manage and track scheduled tasks synced across your data pipeline
          </p>
        </div>

        <Button variant="vector" onClick={openCreate} className="flex items-center gap-1.5"><Plus className="h-4.5 w-4.5" /> 
          Create Task
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COLUMNS.map(c => (
            <div key={c.id} className="rounded-xl border border-dark-sapphire bg-glaucous-blue p-4 min-h-50 flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase text-solar-flare/50">Loading...</span>
            </div>
          ))}
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 items-start md:grid-cols-3 gap-4">
            {COLUMNS.map(c => (
              <Column
                key={c.id}
                id={c.id}
                title={c.title}
                tasks={tasks.filter(t => t.status === c.id)}
                onDelete={handleDelete}
                onEdit={openEdit}
              />
            ))}
          </div>
        </DragDropContext>
      )}

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreate} 
        onUpdate={handleUpdate} 
        editingTask={editingTask} 
      />
    </div>
  );
}
