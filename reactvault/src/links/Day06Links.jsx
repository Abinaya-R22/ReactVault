import HideAndShowApp from '../components/Day06/hideandshow/App';
import TaskCounterHideShowApp from '../components/Day06/taskcounterhideshow/App';

export const DAY06_PROGRAMS = [
  {
    id: 'hide-and-show',
    number: 'Task 01',
    title: 'Hide and Show',
    source: 'Day6/hideandshow',
    description: 'Conditional visibility toggle using React useState.',
    path: '/day-06/hide-and-show',
    component: HideAndShowApp,
  },
  {
    id: 'task-counter-hide-show',
    number: 'Task 02',
    title: 'Counter & Hide/Show Task',
    source: 'Day6/taskcounterhideshow',
    description: 'Combined interactive counter and conditional hide/show state exercise.',
    path: '/day-06/task-counter-hide-show',
    component: TaskCounterHideShowApp,
  },
];
