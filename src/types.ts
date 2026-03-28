export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'completed' | 'current';
  priority?: number;
  labels?: string[];
  dueDate?: string;
}

export interface TaskState {
  currentWork: Task[];
  pendingTasks: Task[];
  completedTasks: Task[];
}
