import { createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
	const [favorites, setFavorites] = useLocalStorage('favorites', []);

	const addFavorite = (product) => {
		setFavorites((prev) => [...prev, product]);
	};

	const removeFavorite = (productId) => {
		setFavorites((prev) => prev.filter((item) => item.id !== productId));
	};

	const isFavorite = (productId) => {
		return favorites.some((item) => item.id === productId);
	};

	return (
		<FavoritesContext.Provider
			value={{ favorites, addFavorite, removeFavorite, isFavorite }}
		>
			{children}
		</FavoritesContext.Provider>
	);
};
