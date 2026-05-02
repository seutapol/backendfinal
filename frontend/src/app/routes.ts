import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Grants from './pages/Grants';
import Scholarships from './pages/Scholarships';
import Competitions from './pages/Competitions';
import FundingDetails from './pages/FundingDetails';
import Categories from './pages/Categories';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminPanel from './pages/AdminPanel';
import Login from './pages/Login';

export const router = createBrowserRouter([
  { path: '/login', Component: Login },
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'grants', Component: Grants },
      { path: 'scholarships', Component: Scholarships },
      { path: 'competitions', Component: Competitions },
      { path: 'opportunity/:id', Component: FundingDetails },
      { path: 'categories', Component: Categories },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'admin', Component: AdminPanel },
    ],
  },
]);
