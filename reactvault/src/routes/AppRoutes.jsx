import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import DayPage from '../pages/DayPage';
import ProgramPage from '../pages/ProgramPage';
import NotFound from '../pages/NotFound';
import { HOME_DAYS } from '../links/HomeLinks';
import { DAY_PROGRAMS_MAP } from '../links/dayProgramsMap';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        {HOME_DAYS.map((day) => {
          const programs = DAY_PROGRAMS_MAP[day.id] || [];
          return (
            <Route key={day.id} path={day.id}>
              <Route index element={<DayPage day={day} programs={programs} />} />
              {programs.map((prog, idx) => (
                <Route
                  key={prog.id}
                  path={`${prog.id}/*`}
                  element={
                    <ProgramPage
                      day={day}
                      programs={programs}
                      programIndex={idx}
                    />
                  }
                />
              ))}
            </Route>
          );
        })}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
