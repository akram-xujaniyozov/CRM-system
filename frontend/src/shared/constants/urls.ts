export const URLS = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    refreshToken: "/auth/refresh",
    me: "/auth/me",
    changePassword: "/auth/change-password",
  },

  users: {
    getAll: "/users",
    getOne: (id: string) => `/users/${id}`,
    create: "/users",
    update: (id: string) => `/users/${id}`,
    activate: (id: string) => `/users/${id}/activate`,
    deactivate: (id: string) => `/users/${id}/deactivate`,
    resetPassword: (id: string) => `/users/${id}/reset-password`,
    assignable: "/users/assignable",
  },

  clients: {
    getAll: "/clients",
    getOne: (id: string) => `/clients/${id}`,
    create: "/clients",
    update: (id: string) => `/clients/${id}`,
    delete: (id: string) => `/clients/${id}`,
    restore: (id: string) => `/clients/${id}/restore`,
  },

  tasks: {
    getAll: "/tasks",
    getOne: (id: string) => `/tasks/${id}`,
    create: "/tasks",
    update: (id: string) => `/tasks/${id}`,
    delete: (id: string) => `/tasks/${id}`,
    assign: (id: string) => `/tasks/${id}/assign`,
    updateStatus: (id: string) => `/tasks/${id}/status`,
    activity: (id: string) => `/tasks/${id}/activity`,
  },

  comments: {
    getAll: (taskId: string) => `/tasks/${taskId}/comments`,
    create: (taskId: string) => `/tasks/${taskId}/comments`,
    update: (id: string) => `/comments/${id}`,
    delete: (id: string) => `/comments/${id}`,
  },

  dashboard: {
    summary: "/dashboard/summary",
    tasks: "/dashboard/tasks",
  },
} as const;
