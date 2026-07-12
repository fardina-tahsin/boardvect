'use client';

import { Draggable } from '@hello-pangea/dnd';
import { Task } from '@/types/task';
import Badge from '../ui/Badge';
import { Trash2, Pencil, Calendar } from 'lucide-react';

interface TaskCardProps { task: Task; index: number; onDelete: (id: string) => void; onEdit: (task: Task) => void; }

export default function TaskCard({ task, index, onDelete, onEdit }: TaskCardProps) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snap) => (
        <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} className={`group rounded-xl border border-dark-sapphire bg-sapphire-deep p-4 ${snap.isDragging ? 'border-zinc-500 bg-zinc-900 shadow-xl' : ''}`}>
          <div className="flex items-start justify-between gap-2 mb-5">
            <h5 className="text-xs font-bold text-solar-flare">{task.title}</h5>
            
            <div className="flex items-center gap-3.5">
              <button onClick={() => onEdit(task)} className="text-solar-flare hover:text-solar-flare/80 cursor-pointer transition-all"><Pencil className="h-4.5 w-4.5" /></button>
              <button onClick={() => onDelete(task.id)} className="text-red-400 hover:text-red-300 cursor-pointer transition-all"><Trash2 className="h-4.5 w-4.5" /></button>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 mb-2.5">
            <Calendar className="h-4 w-4 text-glaucous-light/70" />
            <span className="text-[10px] font-medium text-glaucous-light/70">{task.due_date}</span>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            {task.priority && <Badge variant={task.priority.toLowerCase() as any}>{task.priority}</Badge>}
            {task.tags.map(t => <Badge key={t} variant="tag">{t}</Badge>)}
          </div>
        </div>
      )}
    </Draggable>
  );
}
