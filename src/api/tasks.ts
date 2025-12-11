import type { Task, TaskCategory } from '../types';
import { mockTasks, mockUsers } from './mockData';
import { API_DELAY } from '../utils/constants';
import { generateId } from '../utils/helpers';

/**
 * Имитация сетевой задержки
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Получение списка всех задач
 * Сортировка: сначала открытые, потом по дате (новые первыми)
 */
export async function getTasks(): Promise<Task[]> {
  await delay(API_DELAY);

  const sortedTasks = [...mockTasks].sort((a, b) => {
    // Открытые задачи выше закрытых
    if (a.status === 'open' && b.status !== 'open') return -1;
    if (a.status !== 'open' && b.status === 'open') return 1;
    // Внутри группы — по дате
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  return sortedTasks;
}

/**
 * Получение задачи по ID
 * @throws Error если задача не найдена
 */
export async function getTaskById(id: string): Promise<Task> {
  await delay(API_DELAY);

  const task = mockTasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Задача с ID ${id} не найдена`);
  }

  return task;
}

/**
 * Получение имени создателя задачи
 */
export async function getTaskCreatorName(creatorId: string): Promise<string> {
  await delay(200);

  const user = mockUsers.find((u) => u.id === creatorId);
  return user?.name ?? 'Неизвестный сосед';
}

/**
 * Создание новой задачи
 */
export async function createTask(
  data: Omit<Task, 'id' | 'created_at' | 'status'>
): Promise<Task> {
  await delay(API_DELAY);

  const newTask: Task = {
    ...data,
    id: generateId(),
    status: 'open',
    created_at: new Date().toISOString(),
  };

  mockTasks.unshift(newTask);
  return newTask;
}

/**
 * Фильтрация задач по категории
 */
export async function getTasksByCategory(
  category: TaskCategory
): Promise<Task[]> {
  await delay(API_DELAY);

  return mockTasks.filter((t) => t.category === category);
}
