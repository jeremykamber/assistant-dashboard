import { useEffect, useState } from 'react';
import './App.css';
import { Task, TaskState } from './types';
import { loadTaskState } from './lib/taskLoader';
import { fetchTasksForLabel } from './lib/todoist';

interface TaskSectionProps {
  title: string;
  tasks: Task[];
}

function TaskSection({ title, tasks }: TaskSectionProps) {
  return (
    <section>
      <h2>{title}</h2>
      {tasks.length === 0 ? (
        <p className="empty">No tasks</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <span className="task-title">{task.title}</span>
              {task.priority && <span className="priority">P{task.priority}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function App() {
  const [taskState, setTaskState] = useState<TaskState>({
    currentWork: [],
    pendingTasks: [],
    completedTasks: [],
  });
  const [todoistTasks, setTodoistTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTaskState().then(setTaskState);
    fetchTasksForLabel('niklaus').then(setTodoistTasks);
  }, []);

  return (
    <div className="dashboard">
      <header>
        <h1>Assistant Dashboard</h1>
      </header>

      <main>
        <TaskSection title="Current Work" tasks={taskState.currentWork} />
        <TaskSection title="Pending Tasks" tasks={[...taskState.pendingTasks, ...todoistTasks.filter(t => t.status === 'pending')]} />
        <TaskSection title="Completed Tasks" tasks={[...taskState.completedTasks, ...todoistTasks.filter(t => t.status === 'completed')]} />

        <section>
          <h2>Workspace Tasks</h2>
          <ul>
            <li><a href="/workspace/tasks/automation-log.md" target="_blank">Automation Log</a></li>
            <li><a href="/workspace/tasks/opencode-niklaus-dashboard.txt" target="_blank">OpenCode Dashboard</a></li>
            <li><a href="/workspace/tasks/deepwork-scheduler-plan.md" target="_blank">Deepwork Scheduler</a></li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
