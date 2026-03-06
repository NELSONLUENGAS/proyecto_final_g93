import { Descriptions, Card, Avatar, Button, message } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		message.success('Sesión cerrada');
		navigate('/');
	};

	if (!user) return null;

	return (
		<Card style={{ maxWidth: 600, margin: '0 auto' }}>
			<div style={{ textAlign: 'center', marginBottom: 20 }}>
				<Avatar
					src={user.avatar_url}
					size={100}
					icon={<UserOutlined />}
				/>
			</div>
			<Descriptions
				bordered
				column={1}
			>
				<Descriptions.Item label="Nombre">{user.name}</Descriptions.Item>
				<Descriptions.Item label="Email">{user.email}</Descriptions.Item>
				<Descriptions.Item label="Teléfono">{user.phone}</Descriptions.Item>
				<Descriptions.Item label="Fecha nacimiento">
					{user.birth_date}
				</Descriptions.Item>
				<Descriptions.Item label="País">
					{user.location?.country}
				</Descriptions.Item>
				<Descriptions.Item label="Dirección">{user.address}</Descriptions.Item>
			</Descriptions>
			<Button
				danger
				onClick={handleLogout}
				style={{ marginTop: 20 }}
			>
				Cerrar sesión
			</Button>
		</Card>
	);
};

export default Profile;
