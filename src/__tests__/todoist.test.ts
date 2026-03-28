import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchTasksForLabel } from '../lib/todoist';

describe('fetchTasksForLabel', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('returns sample data when TODOIST_TOKEN is not set', async () => {
    const tasks = await fetchTasksForLabel('niklaus');
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].title).toBe('Review opencode backlog');
  });

  it('returns tasks with correct structure', async () => {
    const tasks = await fetchTasksForLabel('niklaus');
    tasks.forEach((task) => {
      expect(task).toHaveProperty('id');
      expect(task).toHaveProperty('title');
      expect(task).toHaveProperty('status');
    });
  });
});
