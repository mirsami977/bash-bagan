import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from '../pages/Root/Root';
import Errors from '../pages/Error/Errors';
import Home from '../pages/Home/Home';
import Errorn from '../pages/Error/Errorn';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<Errorn></Errorn>,
    children: [
      {
        index: true,
        
        path: "/",
        Component:Home

      },
    ]

  },
]);