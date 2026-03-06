import { createContext, useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getUsers } from '../services/users';
import { setupInterceptors } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [user, setUser, removeUser] = useLocalStorage('user', null, true);
	const [initialLoading, setInitialLoading] = useState(true);
	const [authLoading, setAuthLoading] = useState(false);

	useEffect(() => {
		// const checkSession = async () => {
		// 	try {
		// 		await apiUsers.get('/verify');
		// 	} catch {
		// 		removeUser();
		// 		removeToken();
		// 	}

		// 	setInitialLoading(false);
		// };

		// checkSession();
		// Simular verificación de token
		setInitialLoading(false);
	}, []);

	useEffect(() => {
		setupInterceptors(logout);
	}, []);

	const login = async (email, password) => {
		setAuthLoading(true);

		try {
			const users = await getUsers();
			const foundUser = users.data.find((u) => u.email === email);

			if (foundUser && password === 'password') {
				setUser(foundUser);
				return { success: true };
			}

			return { success: false, error: 'Credenciales inválidas' };
		} catch (error) {
			return { success: false, error: 'Error de conexión' };
		} finally {
			setAuthLoading(false);
		}
	};

	const logout = async () => {
		// try {
		// 	await api.post('/logout');
		// } catch {}
		removeUser();
	};

	return (
		<AuthContext.Provider
			value={{ user, login, logout, initialLoading, authLoading }}
		>
			{children}
		</AuthContext.Provider>
	);
};
