import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { CalendarPage } from './pages/CalendarPage';
import { ClientsPage } from './pages/ClientsPage';
import { ClientProfile } from './pages/ClientProfile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: 'calendar',
        Component: CalendarPage,
      },
      {
        path: 'clients',
        Component: ClientsPage,
      },
      {
        path: 'clients/:clientId',
        Component: ClientProfile,
      },
    ],
  },
]);
