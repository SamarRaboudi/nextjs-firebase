'use client';

import { useDraggable } from '@dnd-kit/core';
import { useState } from 'react';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function TaskCard({ task, onDelete, onEdit }: any) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
    disabled: isEditing, 
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    transition: transform ? 'transform 200ms ease' : undefined,
  };

  const handleSave = () => {
    if (title.trim()) {
      onEdit(task.id, title.trim());
      setIsEditing(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(!isEditing ? listeners : {})}
      {...(!isEditing ? attributes : {})}
      className={`bg-white border p-2 rounded shadow-sm space-y-2 ${!isEditing ? 'cursor-grab' : ''}`}
    >
      {isEditing ? (
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          className="w-full border-none outline-none"
          autoFocus
        />
      ) : (
        <div className="flex justify-between items-center">
          <span onDoubleClick={() => setIsEditing(true)}>{task.title}</span>
          <div className="space-x-2">
            <button
                onClick={(e) => {
                    e.stopPropagation(); 
                    setIsEditing(true);
                }}
                className="text-blue-600 text-sm cursor-pointer"
                >
                <PencilIcon className="w-4" />
                </button>

                <button
                onClick={(e) => {
                    e.stopPropagation(); 
                    onDelete(task.id);
                }}
                className="text-red-600 text-sm cursor-pointer"
                >
                <TrashIcon className="w-4" />
                </button>
          </div>
        </div>
      )}
    </div>
  );
}
