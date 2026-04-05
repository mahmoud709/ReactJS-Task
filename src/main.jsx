import './index.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Users from "./Components/Users/Users";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UserModel from "./Components/UserModel/UserModel";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Users />,
  },
  {
    path: "/users/:id",
    element: <UserModel />,
  },
]);
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);