import { Navigate, useLocation } from "react-router";
import { Props, useAuth } from "../Contexts/useAuth";

const ProtectedRoutes = ({ children }: Props) => {
	const { isLoggedIn } = useAuth();
	const location = useLocation();

	return isLoggedIn() ? (
		<>{children}</>
	) : (
		<Navigate to="/login" state={{ from: location }} replace />
	);
};

export default ProtectedRoutes;
