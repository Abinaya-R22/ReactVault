import { SpaceThemeProvider } from './context/SpaceThemeContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <SpaceThemeProvider>
      <AppRoutes />
    </SpaceThemeProvider>
  );
}
