import HooksApp from '../components/Day05/hooks/App';
import TaskApp from '../components/Day05/task/App';

export const DAY05_PROGRAMS = [
  {
    id: 'hooks',
    number: 'Task 01',
    title: 'React Hooks & Routes',
    source: 'Day5/hooks',
    description: 'Hooks practice with internal MemoryRouter navigation.',
    path: '/day-05/hooks',
    component: HooksApp,
  },
  {
    id: 'task',
    number: 'Task 02',
    title: 'Day 05 Multi-Page Task',
    source: 'Day5/task',
    description: 'Routed Home, About, and Contact pages using internal MemoryRouter.',
    path: '/day-05/task',
    component: TaskApp,
  },
];
