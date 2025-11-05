import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../Contexts/useAuth";

type Props = {};

const Navbar = (props: Props) => {
	const { isLoggedIn, logout, user } = useAuth();
	return (
		<nav className="relative container mx-auto p-6">
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-20">
					<Link to="/">
						<img alt="logo" />
					</Link>
					<div className="hidden font-bold lg:flex">
						<Link to="/search" className="text-black hover:text-darkBlue">
							Search
						</Link>
					</div>
				</div>
				{isLoggedIn() ? (
					<div className="hidden lg:flex items-center space-x-6 text-back">
						<div className="hover:text-darkBlue">Welcome, {user?.userName}</div>
						<p
							onClick={logout}
							className="px-8 py-3 font-bold rounded text-white bg-lightGreen hover:opacity-70"
						>
							Logout
						</p>
					</div>
				) : (
					<div className="hidden lg:flex items-center space-x-6 text-back">
						<Link className="hover:text-darkBlue" to="/login">
							Login
						</Link>
						<Link
							to="register"
							className="px-8 py-3 font-bold rounded text-white bg-lightGreen hover:opacity-70"
						>
							Signup
						</Link>
					</div>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
