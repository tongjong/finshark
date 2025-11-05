import { createContext, useContext, useEffect, useState } from "react";
import { UserProfile } from "../Models/User";
import { loginAPI, registerAPI } from "../Services/AuthService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

type UserContextType = {
	user: UserProfile | null;
	token: string | undefined;
	registerUser: (email: string, username: string, password: string) => void;
	loginUser: (username: string, password: string) => void;
	logout: () => void;
	isLoggedIn: () => boolean;
};
export interface Props {
	children: React.ReactNode;
}
const UserContext = createContext<UserContextType>({} as UserContextType);

export const UserProvider = ({ children }: Props) => {
	const navigate = useNavigate();
	const [user, setUser] = useState<UserProfile | null>(null);
	const [token, setToken] = useState<string>("");
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		const user = localStorage.getItem("user");
		const token = localStorage.getItem("token");
		if (user && token) {
			setUser(JSON.parse(user));
			setToken(token);
		}
		setIsReady(true);
	}, []);

	const registerUser = async (
		username: string,
		email: string,
		password: string
	) => {
		await registerAPI(username, email, password)
			.then((res) => {
				if (res) {
					toast.success("Registered sucessfully.");
					navigate("/login");
				}
			})
			.catch((e) => toast.warning("server error occured"));
	};

	const loginUser = async (username: string, password: string) => {
		await loginAPI(username, password)
			.then((res) => {
				console.log("res:", res);
				if (res) {
					localStorage.setItem("token", res?.data.token);

					const newUser = {
						userName: res?.data.userName,
						email: res?.data.email,
					};
					localStorage.setItem("user", JSON.stringify(newUser));
					setUser(newUser);
					setToken(res?.data.token);
					toast.success("Login Success.");
					navigate("/search");
				}
			})
			.catch((e) => toast.warning("server error occured"));
	};

	const isLoggedIn = () => {
		return !!user;
	};

	const logout = () => {
		localStorage.removeItem("user");
		localStorage.removeItem("token");
		setToken("");
		setUser(null);
		navigate("/");
	};
	return (
		<UserContext.Provider
			value={{ user, token, registerUser, loginUser, logout, isLoggedIn }}
		>
			{isReady ? children : null}
		</UserContext.Provider>
	);
};
export const useAuth = () => useContext(UserContext);
