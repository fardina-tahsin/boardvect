import { apiRequest } from './api';
import { Task } from '@/types/task';

export const taskService = {
  fetchByDate: (date: string) =>
    apiRequest<Task[]>(`/api/tasks/?date=${date}`),

  create: (data: Partial<Task>) =>
    apiRequest<Task>('/api/tasks/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<Task>) =>
    apiRequest<Task>(`/api/tasks/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  remove: (id: string) =>
    apiRequest<void>(`/api/tasks/${id}/`, { method: 'DELETE' }),
};
