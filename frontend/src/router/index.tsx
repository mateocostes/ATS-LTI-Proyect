import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import { HomePage } from '../pages/Home/HomePage';
import { UsersPage } from '../pages/Users/UsersPage';

/**
 * Application router — flat, declarative, easy to extend.
 * Lazy imports can be added here when code-splitting is needed.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'users', element: <UsersPage /> },
    ],
  },
]);
