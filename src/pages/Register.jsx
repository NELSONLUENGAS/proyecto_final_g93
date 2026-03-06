import { Form, Input, Button, message, DatePicker } from 'antd';
import {
	UserOutlined,
	LockOutlined,
	MailOutlined,
	PhoneOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../services/users';

const Register = () => {
	const navigate = useNavigate();

	const onFinish = async (values) => {
		try {
			const newUser = {
				name: values.name,
				email: values.email,
				phone: values.phone,
				birth_date: values.birth_date.format('YYYY-MM-DD'),
				gender: values.gender,
				location: { city: 'Ciudad', country: 'País' },
				address: values.address,
				status: 1,
				last_seen: new Date().toISOString(),
				online: true,
				avatar_url: 'https://devsapihub.com/img-users/default.jpg',
			};
			await createUser(newUser);
			message.success('Usuario registrado (simulado)');
			navigate('/login');
		} catch {
			message.error('Error al registrar');
		}
	};

	return (
		<div style={{ maxWidth: 400, margin: '50px auto' }}>
			<h2>Registro</h2>
			<Form
				onFinish={onFinish}
				layout="vertical"
			>
				<Form.Item
					name="name"
					label="Nombre"
					rules={[{ required: true }]}
				>
					<Input prefix={<UserOutlined />} />
				</Form.Item>
				<Form.Item
					name="email"
					label="Email"
					rules={[{ required: true, type: 'email' }]}
				>
					<Input prefix={<MailOutlined />} />
				</Form.Item>
				<Form.Item
					name="password"
					label="Contraseña"
					rules={[{ required: true }]}
				>
					<Input.Password prefix={<LockOutlined />} />
				</Form.Item>
				<Form.Item
					name="phone"
					label="Teléfono"
				>
					<Input prefix={<PhoneOutlined />} />
				</Form.Item>
				<Form.Item
					name="birth_date"
					label="Fecha de nacimiento"
				>
					<DatePicker style={{ width: '100%' }} />
				</Form.Item>
				<Form.Item
					name="gender"
					label="Género"
				>
					<Input />
				</Form.Item>
				<Form.Item
					name="address"
					label="Dirección"
				>
					<Input />
				</Form.Item>
				<Form.Item>
					<Button
						type="primary"
						htmlType="submit"
						block
					>
						Registrarse
					</Button>
				</Form.Item>
			</Form>
		</div>
	);
};

export default Register;
