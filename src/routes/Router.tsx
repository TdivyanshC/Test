import React, { lazy } from "react";
import { Navigate } from "react-router-dom";
import Loadable from "../components/loadable/Loadable";

const Layout = Loadable(lazy(() => import("../components/layout/Layout")));
const Landing = Loadable(lazy(() => import("../views/landing/Landing")));
const Dashboard = Loadable(lazy(() => import("../views/dashboard/Dashboard")));
const Explore = Loadable(lazy(() => import("../views/explore/Explore")));
const Offers = Loadable(lazy(() => import("../views/offers/Offers")));
const History = Loadable(lazy(() => import("../views/history/History")));
const Sell = Loadable(lazy(() => import("../views/sell/Sell")));
const Login = Loadable(lazy(() => import("../views/login/Login")));
const Notfound = Loadable(
  lazy(() => import("../components/errorboundary/404"))
);

const Router = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/dashboard", exact: true, element: <Dashboard /> },
      { path: "/explore", exact: true, element: <Explore /> },
      { path: "/offers", exact: true, element: <Offers /> },
      { path: "/history", exact: true, element: <History /> },
      { path: "/sell", exact: true, element: <Sell /> },
      { path: "/login", exact: true, element: <Login /> },
      { path: "/auth/404", exact: true, element: <Notfound /> },
      { path: "*", element: <Navigate to="/auth/404" /> }
    ]
  }
];

export default Router;
