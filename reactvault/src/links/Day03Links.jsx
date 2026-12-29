import MyTaskApp from '../components/Day03/mytask/App';
import PropsChildrenApp from '../components/Day03/propschildren/App';

export const DAY03_PROGRAMS = [
  {
    id: 'my-task',
    number: 'Task 01',
    title: 'My Task (Cards & ActionButton)',
    source: 'Day3/mytask',
    description: 'Reusable Cards and ActionButton components using props and children.',
    path: '/day-03/my-task',
    component: MyTaskApp,
  },
  {
    id: 'props-children',
    number: 'Task 02',
    title: 'Props & Children Showcase',
    source: 'Day3/propschildren',
    description: 'Composing Box, Products, Input, and Cards components with props.children.',
    path: '/day-03/props-children',
    component: PropsChildrenApp,
  },
];
