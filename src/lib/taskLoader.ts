import { TaskState } from '../types';

const STATE_PATH = '/workspace/tasks/state.json';

export async function loadTaskState(): Promise<TaskState> {
  try {
    const response = await fetch(STATE_PATH);
    if (!response.ok) {
      throw new Error(`Failed to load state: ${response.statusText}`);
    }
    return await response.json();
  } catch {
    return {
      currentWork: [],
      pendingTasks: [],
      completedTasks: [],
    };
  }
}
