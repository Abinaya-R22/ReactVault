import CraProjectApp from '../components/Day01/craproject/App';
import MyApp from '../components/Day01/myapp/App';

export const DAY01_PROGRAMS = [
  {
    id: 'cra-project',
    number: 'Task 01',
    title: 'CRA Starter Project',
    source: 'Day1/craproject',
    description: 'Classic Create React App starter converted to .jsx with logo SVG and header.',
    path: '/day-01/cra-project',
    component: CraProjectApp,
  },
  {
    id: 'my-app',
    number: 'Task 02',
    title: 'Vite Starter (MyApp)',
    source: 'Day1/myapp',
    description: 'Vite + React starter with hero assets, documentation links, and counter button.',
    path: '/day-01/my-app',
    component: MyApp,
  },
];
