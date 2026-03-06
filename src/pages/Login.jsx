import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
	const { login } = useAuth();
	const navigate = useNavigate();

	const onFinish = async (values) => {
		const result = await login(values.email, values.password);
		if (result.success) {
			message.success('¡Bienvenido!');
			navigate('/');
		} else {
			message.error(result.error);
		}
	};

	return (
		<div style={{ maxWidth: 300, margin: '50px auto' }}>
			<h2>Iniciar Sesión</h2>
			<Form onFinish={onFinish}>
				<Form.Item
					name="email"
					rules={[{ required: true, type: 'email' }]}
				>
					<Input
						prefix={<UserOutlined />}
						placeholder="Email"
					/>
				</Form.Item>
				<Form.Item
					name="password"
					rules={[{ required: true }]}
				>
					<Input.Password
						prefix={<LockOutlined />}
						placeholder="Contraseña"
					/>
				</Form.Item>
				<Form.Item>
					<Button
						type="primary"
						htmlType="submit"
						block
					>
						Ingresar
					</Button>
				</Form.Item>
			</Form>
			<div style={{ textAlign: 'center' }}>
				¿No tienes cuenta? <Link to="/register">Regístrate</Link>
			</div>
		</div>
	);
};

export default Login;
