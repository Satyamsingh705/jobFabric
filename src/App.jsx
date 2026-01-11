import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import Home from "./components/Home";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";
import AdminPanel from "./components/Admin/AdminPanel";

const appRouter = createBrowserRouter([
	{
		path: "/",
		element: <Home />,
	},
	{
		path: "/login",
		element: <Login />,
	},
	{
		path: "/signup",
		element: <Signup />,
	},
	{
		path: "/jobs",
		element: <Jobs />,
	},
	{
		path: "/browse",
		element: <Browse />,
	},
	{
		path: "/profile",
		element: <Profile />,
	},
	{
		path: "/description/:id",
		element: <JobDescription />,
	},
	{
		path: "/admin/jobs",
		element: <AdminPanel />,
	},
	{
		path: "/admin",
		element: <AdminPanel />,
	},
]);
function App() {
	return (
		<div>
			<RouterProvider router={appRouter} />
		</div>
	);
}

export default App;
