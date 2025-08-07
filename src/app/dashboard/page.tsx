'use client';

import { getTaskCountsByStatus } from '../firebase/tasks';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { Card } from '../components/card'; 

export default function Home() {
  const [tasksCount, setTasksCount] = useState<Record<string, number>>({});
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
        const counts = await getTaskCountsByStatus(user.uid);
        setTasksCount(counts);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold mb-4">My Task Overview</h1>
      <div className="flex flex-row gap-4 flex-wrap md:flex-nowrap">
        <Card title="To Do" value={tasksCount.todo !== undefined ? tasksCount.todo : ""} type="todo" />
        <Card title="In Progress" value={tasksCount['in-progress'] !== undefined ? tasksCount['in-progress'] : ""} type="inProgress" />
        <Card title="Done" value={tasksCount.done !== undefined ? tasksCount.done : ""} type="done" />
      </div>
    </div>
  );
}
