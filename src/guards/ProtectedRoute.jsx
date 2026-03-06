import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute = ({ children }) => {
	const { user, authLoading } = useAuth();
	if (authLoading) return null;
	return user ? (
		children
	) : (
		<Navigate
			to="/login"
			replace
		/>
	);
};
