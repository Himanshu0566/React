import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./Dashboard";
import CreateUser from "./CreateUser";
import AllUsers from "./AllUsers";

const myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
    children: [
      {
        path: "/",
        element: <CreateUser />,
      },
      {
        path: "/all-emp",
        element: <AllUsers />,
      },
    ],
  },
]);

const Router = () => {
  return (
    <div>
      <RouterProvider router={myRoutes}></RouterProvider>
    </div>
  );
};
export default Router;
