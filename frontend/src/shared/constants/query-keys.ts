export const QUERY_KEYS = {
  ME: ["me"],

  DASHBOARD: {
    SUMMARY: ["dashboard", "summary"],
    TASKS: (params?: object) => ["dashboard", "tasks", params],
  },

  USERS: {
    ALL: (params?: object) => ["users", params],
    DETAIL: (id: string) => ["users", id],
    ASSIGNABLE: ["users", "assignable"],
  },

  CLIENTS: {
    ALL: (params?: object) => ["clients", params],
    DETAIL: (id: string) => ["clients", id],
  },

  TASKS: {
    ALL: (params?: object) => ["tasks", params],
    DETAIL: (id: string) => ["tasks", id],
    ACTIVITY: (id: string) => ["tasks", id, "activity"],
  },

  COMMENTS: {
    ALL: (taskId: string) => ["comments", taskId],
  },
} as const;
