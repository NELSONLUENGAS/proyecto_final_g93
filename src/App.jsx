import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

// Guards
import { ProtectedRoute } from './guards/ProtectedRoute';
import { AdminRoute } from './guards/AdminRoute';

// Páginas públicas
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';

// Páginas de usuario (protegidas)
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';

// Páginas de admin (protegidas + rol)
import ProductList from './pages/admin/ProductList';
import ProductForm from './pages/admin/ProductForm';
import NotFound from './pages/NotFound';

function App() {
	return (
		<AuthProvider>
			<CartProvider>
				<FavoritesProvider>
					<Routes>
						{/* Rutas públicas */}
						<Route element={<PublicLayout />}>
							<Route
								path="/"
								element={<Home />}
							/>
							<Route
								path="/product/:id"
								element={<ProductDetail />}
							/>
							<Route
								path="/login"
								element={<Login />}
							/>
							<Route
								path="/register"
								element={<Register />}
							/>
							<Route
								path="*"
								element={<NotFound />}
							/>
						</Route>

						{/* Rutas de usuario (protegidas) */}
						<Route
							element={
								<ProtectedRoute>
									<UserLayout />
								</ProtectedRoute>
							}
						>
							<Route
								path="/cart"
								element={<Cart />}
							/>
							<Route
								path="/favorites"
								element={<Favorites />}
							/>
							<Route
								path="/profile"
								element={<Profile />}
							/>
							<Route
								path="/checkout"
								element={<Checkout />}
							/>
						</Route>

						{/* Rutas de admin (protegidas + rol) */}
						<Route
							element={
								<AdminRoute>
									<AdminLayout />
								</AdminRoute>
							}
						>
							<Route
								path="/admin/products"
								element={<ProductList />}
							/>
							<Route
								path="/admin/products/new"
								element={<ProductForm />}
							/>
							<Route
								path="/admin/products/edit/:id"
								element={<ProductForm />}
							/>
						</Route>
					</Routes>
				</FavoritesProvider>
			</CartProvider>
		</AuthProvider>
	);
}

export default App;
