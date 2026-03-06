import { Layout, Menu, Badge, Avatar, Dropdown, Button } from 'antd';
import {
	ShoppingCartOutlined,
	HeartOutlined,
	UserOutlined,
	LoginOutlined,
	LogoutOutlined,
	DashboardOutlined,
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useFavorites } from '../hooks/useFavorites';

const { Header } = Layout;

const Navbar = () => {
	const { user, logout } = useAuth();
	const { totalItems } = useCart();
	const { favorites } = useFavorites();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate('/');
	};

	const userMenuItems = [
		{
			key: 'profile',
			label: <Link to="/profile">Perfil</Link>,
		},
		{
			key: 'logout',
			label: (
				<span>
					Cerrar Sesión
					<LogoutOutlined />
				</span>
			),
			onClick: handleLogout,
		},
	];

	const items = [{ key: 'home', label: <Link to="/">Inicio</Link> }];

	if (user) {
		if (user.email.includes('admin')) {
			items.push({
				key: 'admin',
				label: (
					<Link to="/admin/products">
						<DashboardOutlined /> Admin
					</Link>
				),
			});
		}
		items.push({
			key: 'user',
			label: (
				<Dropdown
					menu={{ items: userMenuItems }}
					placement="bottomRight"
				>
					<span style={{ cursor: 'pointer' }}>
						<Avatar
							src={user.avatar_url}
							icon={<UserOutlined />}
							size="small"
						/>
						<span style={{ marginLeft: 8 }}>{user.name}</span>
					</span>
				</Dropdown>
			),
		});
		items.push({
			key: 'cart',
			label: (
				<Link to="/cart">
					<Badge count={totalItems}>
						<ShoppingCartOutlined style={{ color: 'white' }} />{' '}
						<span style={{ color: 'white' }}>Carrito</span>
					</Badge>
				</Link>
			),
		});
		items.push({
			key: 'favorites',
			label: (
				<Link to="/favorites">
					<Badge count={favorites.length}>
						<HeartOutlined style={{ color: 'white' }} />{' '}
						<span style={{ color: 'white' }}>Favoritos</span>
					</Badge>
				</Link>
			),
		});
	} else {
		items.push({
			key: 'login',
			label: (
				<Link to="/login">
					<LoginOutlined /> Login
				</Link>
			),
		});
	}

	return (
		<Header style={{ position: 'fixed', zIndex: 1, width: '100%', top: 0 }}>
			<div
				style={{ float: 'left', color: '#fff', fontSize: 20, marginRight: 30 }}
			>
				Ecommerce
			</div>
			<Menu
				theme="dark"
				mode="horizontal"
				items={items}
				style={{ lineHeight: '64px' }}
			/>
		</Header>
	);
};

export default Navbar;
