import React from "react";
import { createBrowserRouter } from "react-router";
import Home from "../Home/Home";
import App from "../../App";
import Install from "../Install/Install";
import Root from "../Root/Root";
import Error from "../Error/Error";
import Apps from "../Apps/Apps";
import AppDetails from "../AppDetails/AppDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("../heroApp.json"),
        Component: Home,
      },
      {
        path: "/apps",
        loader: () => fetch("../heroApp.json"),
        Component: Apps,
      },
      {
        path: "/appDetails/:id",
        loader: () => fetch("../heroApp.json"),
        Component: AppDetails,
      },
      {
        path: "/install",
        loader: () => fetch("../heroApp.json"),
        Component: Install,
      },
    ],
  },
]);
