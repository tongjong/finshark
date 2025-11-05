import { Outlet } from "react-router";
import Navbar from "./Components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserProvider } from "./Contexts/useAuth";

const App = () => {
	return (
		<div>
			<UserProvider>
				<Navbar />
				<Outlet />
				<ToastContainer />
			</UserProvider>
		</div>
	);
};

export default App;
