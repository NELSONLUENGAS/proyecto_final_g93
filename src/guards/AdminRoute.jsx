import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const AdminRoute = ({ children }) => {
	const { user, authLoading } = useAuth();
	if (authLoading) return null;
	// Consideramos admin si el email contiene "admin" (simplificado)
	if (!user || !user.email.includes('admin')) {
		return (
			<Navigate
				to="/"
				replace
			/>
		);
	}
	return children;
};
