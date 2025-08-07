import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";

const TASKS_COLLECTION = "tasks";

export async function getUserTasks(userId: string) {
  const q = query(collection(db, TASKS_COLLECTION), where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function addTask(userId: string, title: string) {
  const task = {
    title,
    status: "todo",
    userId,
    createdAt: serverTimestamp(),
  };
  const docRef = await addDoc(collection(db, TASKS_COLLECTION), task);
  return { id: docRef.id, ...task };
}

export async function updateTask(id: string, data: Partial<{ title: string; status: string }>) {
  const taskRef = doc(db, TASKS_COLLECTION, id);
  await updateDoc(taskRef, data);
}

export async function deleteTask(id: string) {
  await deleteDoc(doc(db, TASKS_COLLECTION, id));
}

export async function getTaskCountsByStatus(userId: string) {
  const statuses = ['todo', 'in-progress', 'done'];
  const counts: Record<string, number> = {};

  for (const status of statuses) {
    const q = query(
      collection(db, TASKS_COLLECTION),
      where("userId", "==", userId),
      where("status", "==", status)
    );
    const snapshot = await getDocs(q);
    counts[status] = snapshot.size;
  }

  return counts; 
}

