'use client';

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase/config";
import {
  getUserTasks,
  addTask,
  deleteTask,
  updateTask,
} from "../../firebase/tasks";
import { PlusIcon } from '@heroicons/react/24/outline';

import {
  DndContext,
  closestCenter,
} from '@dnd-kit/core';
import Column from "../../components/column";

export default function TasksPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState<any[]>([]);

  const fetchAll = async (uid: string) => {
    const allTasks = await getUserTasks(uid);
    setTasks(allTasks);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
        await fetchAll(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleAdd = async () => {
    if (!newTask.trim() || !userId) return;
    const task = await addTask(userId, newTask.trim());
    setTasks(prev => [...prev, task]);
    setNewTask("");
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleEdit = async (id: string, newTitle: string) => {
    await updateTask(id, { title: newTitle });
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, title: newTitle } : t)));
  };

    const handleDragEnd = async (event: any) => {
        const { active, over } = event;
        if (!over || !userId) return;

        const taskId = active.id;
        const newStatus = over.id; 

        const task = tasks.find(t => t.id === taskId);
        if (!task || task.status === newStatus) return;

        setTasks(prev =>
            prev.map(t =>
            t.id === taskId ? { ...t, status: newStatus } : t
            )
        );

        await updateTask(taskId, { status: newStatus });
    };

  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button onClick={handleAdd} className="flex items-center bg-blue-600 text-white px-6 py-1 rounded cursor-pointer">
          Add <PlusIcon className="h-5 md:ml-4" />
        </button>
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex gap-4">
          {['todo', 'in-progress', 'done'].map((status) => (
            <Column
              key={status}
              status={status}
              tasks={tasks.filter((task) => task.status === status)}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
