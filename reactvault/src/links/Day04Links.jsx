import ReactRouterDomApp from '../components/Day04/reactrouterdom/App';
import RenderingMethodsApp from '../components/Day04/renderingmethods/App';

export const DAY04_PROGRAMS = [
  {
    id: 'react-router-dom',
    number: 'Task 01',
    title: 'React Router DOM App',
    source: 'Day4/reactrouterdom',
    description: 'Multi-page app with Home, About, Contact, Login, and Student routes.',
    path: '/day-04/react-router-dom',
    component: ReactRouterDomApp,
  },
  {
    id: 'rendering-methods',
    number: 'Task 02',
    title: 'Rendering Methods',
    source: 'Day4/renderingmethods',
    description: 'Primitive and non-primitive rendering with map, filter, reduce, and find.',
    path: '/day-04/rendering-methods',
    component: RenderingMethodsApp,
  },
];
