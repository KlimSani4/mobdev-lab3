import type { User } from '../types';
import { mockUsers, defaultUserProfile } from './mockData';
import { API_DELAY } from '../utils/constants';
import { getKarmaLevel } from '../utils/helpers';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Получение профиля пользователя по ID
 */
export async function getUserById(id: string): Promise<User | null> {
  await delay(API_DELAY);

  return mockUsers.find((u) => u.id === id) ?? null;
}

/**
 * Получение профиля текущего пользователя
 * В реальном приложении данные загружались бы с сервера по токену
 */
export async function getCurrentUserProfile(): Promise<User> {
  await delay(API_DELAY);
  return defaultUserProfile;
}

/**
 * Обновление профиля текущего пользователя
 * Автоматически пересчитывает уровень кармы
 */
export async function updateUserProfile(
  updates: Partial<Omit<User, 'id' | 'level'>>
): Promise<User> {
  await delay(API_DELAY);

  const updatedProfile: User = {
    ...defaultUserProfile,
    ...updates,
    level: getKarmaLevel(updates.karma ?? defaultUserProfile.karma),
  };

  // В реальном приложении здесь был бы запрос к серверу
  Object.assign(defaultUserProfile, updatedProfile);

  return updatedProfile;
}
