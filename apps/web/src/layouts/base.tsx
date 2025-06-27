import React from 'react';
import HomeRoute from '../routes';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router';
import Footer from '../components/Footer';

const router = createBrowserRouter([
  {
    path: '/',
    Component: () => (
      <React.Fragment>
        <Outlet />
        <Footer />
      </React.Fragment>
    ),
    children: [{ index: true, Component: HomeRoute }],
  },
]);

const BaseLayout = () => {
  return <RouterProvider router={router} />;
};

export default BaseLayout;
