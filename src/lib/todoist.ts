import { Task } from '../types';

const TODOIST_TOKEN = import.meta.env.VITE_TODOIST_TOKEN;

const SAMPLE_TASKS: Task[] = [
  { id: '1', title: 'Review opencode backlog', status: 'current', priority: 1 },
  { id: '2', title: 'Update AGENTS.md documentation', status: 'pending', priority: 2 },
  { id: '3', title: 'Check calendar for tomorrow', status: 'pending', priority: 3 },
  { id: '4', title: 'Process morning tasks', status: 'completed', priority: 1 },
];

export async function fetchTasksForLabel(label: string): Promise<Task[]> {
  if (!TODOIST_TOKEN) {
    console.warn('TODOIST_TOKEN not set, returning sample data');
    return SAMPLE_TASKS;
  }

  try {
    const response = await fetch(`https://api.todoist.com/rest/v2/tasks?label=${label}`, {
      headers: {
        Authorization: `Bearer ${TODOIST_TOKEN}`,
      },
    });
    if (!response.ok) {
      throw new Error(`Todoist API error: ${response.statusText}`);
    }
    const tasks = await response.json();
    return tasks.map((t: { id: number; content: string; is_completed: boolean }) => ({
      id: String(t.id),
      title: t.content,
      status: t.is_completed ? 'completed' : 'pending',
    }));
  } catch {
    return SAMPLE_TASKS;
  }
}
