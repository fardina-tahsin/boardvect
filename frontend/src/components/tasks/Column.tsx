'use client';

import { Droppable } from '@hello-pangea/dnd';
import { Task, TaskStatus } from '@/types/task';
import TaskCard from './TaskCard';

interface ColumnProps {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export default function Column({ id, title, tasks, onDelete, onEdit }: ColumnProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-dark-sapphire bg-glaucous-blue p-4">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-sapphire-deep">{title}</h4>
        <span className="rounded-full bg-solar-flare border-dark-sapphire px-2 py-0.5 text-[10px] font-bold text-glaucous-blue">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={id}>
        {(provided) => (
          <div 
            ref={provided.innerRef} 
            {...provided.droppableProps} 
            className="flex-1 flex flex-col gap-2.5">
            
            {tasks.length === 0 ? (
              <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-dark-sapphire bg-dark-sapphire/40 p-6 text-center text-[10px] uppercase font-bold text-solar-flare/75">
                No Tasks Logged
              </div>
            ) : (
              tasks.map((t, idx) => <TaskCard key={t.id} task={t} index={idx} onDelete={onDelete} onEdit={onEdit} />)
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
