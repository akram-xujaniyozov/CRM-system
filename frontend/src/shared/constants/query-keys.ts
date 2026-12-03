export const CLIENT_OPTIONS_PARAMS = {
  limit: '100',
  offset: '0',
  sort: 'fullName',
  order: 'asc',
} as const

export const QUERY_KEYS = {
  ME: ['me'] as const,

  DASHBOARD: {
    SUMMARY: ['dashboard-summary'] as const,
    TASKS_ROOT: ['dashboard-tasks'] as const,
    TASKS: (type: 'recent' | 'overdue') =>
      ['dashboard-tasks', { type }] as const,
  },

  USERS: {
    ROOT: ['users'] as const,
    ALL: (search: string) => ['users', search] as const,
    ONE: (id: string) => ['users', id] as const,
    ASSIGNABLE: ['users-assignable'] as const,
  },

  CLIENTS: {
    ROOT: ['clients'] as const,
    ALL: (params: string) => ['clients', params] as const,
    DETAIL: (id: string) => ['clients', id] as const,
    OPTIONS: ['clients', CLIENT_OPTIONS_PARAMS] as const,
  },

  TASKS: {
    ROOT: ['tasks'] as const,
    ALL: (search: string) => ['tasks', search] as const,
    LIST: (params: Record<string, string>) => ['tasks', params] as const,
    ONE: (id: string) => ['tasks', id] as const,
    ACTIVITY_ROOT: ['task-activity'] as const,
    ACTIVITY: (id: string) => ['task-activity', id] as const,
  },

  COMMENTS: {
    ROOT: ['comments'] as const,
    BY_TASK: (taskId: string) => ['comments', taskId] as const,
  },
} as const
