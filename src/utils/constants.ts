import type { TaskCategory, TaskStatus } from '../types';

/**
 * Словарь категорий задач для отображения в UI
 */
export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  delivery: 'Доставка',
  tools: 'Инструменты',
  pets: 'Питомцы',
  other: 'Другое',
};

/**
 * Иконки категорий (emoji для простоты)
 */
export const CATEGORY_ICONS: Record<TaskCategory, string> = {
  delivery: '📦',
  tools: '🔧',
  pets: '🐾',
  other: '📋',
};

/**
 * Словарь статусов задач
 */
export const STATUS_LABELS: Record<TaskStatus, string> = {
  open: 'Открыта',
  in_progress: 'В работе',
  closed: 'Закрыта',
};

/**
 * Цвета статусов для визуального различия
 */
export const STATUS_COLORS: Record<TaskStatus, string> = {
  open: '#4CAF50',
  in_progress: '#FF9800',
  closed: '#9E9E9E',
};

/**
 * Пороговые значения кармы для уровней
 */
export const KARMA_THRESHOLDS = {
  NEWCOMER: 0,
  NEIGHBOR: 50,
  HELPER: 200,
  LEGEND: 500,
} as const;

/**
 * Ключи для AsyncStorage
 */
export const STORAGE_KEYS = {
  USER_PROFILE: '@neighbors_plus/user_profile',
  CACHED_TASKS: '@neighbors_plus/cached_tasks',
} as const;

/**
 * Задержка для имитации сетевых запросов (мс)
 */
export const API_DELAY = 800;
