'use client';

import { useDroppable } from '@dnd-kit/core';
import TaskCard from './taskCard';

export default function Column({ status, tasks, onDelete, onEdit }: any) {
  const { setNodeRef } = useDroppable({ id: status });

  return (
    <div ref={setNodeRef} className="flex-1 bg-sky-100 p-4 rounded min-h-[300px]">
      <h2 className="text-lg font-semibold capitalize mb-2">{status.replace('-', ' ')}</h2>
      <div className="space-y-2">
        {tasks.map((task: any) => (
          <TaskCard key={task.id} task={task} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
}
