import ArrayObjProcessApp from '../components/Day07/arrayobjprocess/App';
import ArrayOfObjTaskApp from '../components/Day07/arrayofobjtask/App';
import ArrayTaskApp from '../components/Day07/arraytask/App';
import ObjectTaskApp from '../components/Day07/objecttask/App';

export const DAY07_PROGRAMS = [
  {
    id: 'array-obj-process',
    number: 'Task 01',
    title: 'Array & Object Process',
    source: 'Day7/arrayobjprocess',
    description: 'Processing arrays and objects with React state and list rendering.',
    path: '/day-07/array-obj-process',
    component: ArrayObjProcessApp,
  },
  {
    id: 'array-of-obj-task',
    number: 'Task 02',
    title: 'Array of Objects Task (Task7)',
    source: 'Day7/arrayofobjtask',
    description: 'Rendering and transforming structured arrays of objects in Task7.',
    path: '/day-07/array-of-obj-task',
    component: ArrayOfObjTaskApp,
  },
  {
    id: 'array-task',
    number: 'Task 03',
    title: 'Array Tasks (Task1 & Task2)',
    source: 'Day7/arraytask',
    description: 'Array manipulation and rendering exercises with Task1 and Task2.',
    path: '/day-07/array-task',
    component: ArrayTaskApp,
  },
  {
    id: 'object-task',
    number: 'Task 04',
    title: 'Object Tasks (Task4 & Task5)',
    source: 'Day7/objecttask',
    description: 'Object property rendering and state updates in Task4 and Task5.',
    path: '/day-07/object-task',
    component: ObjectTaskApp,
  },
];
