import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const { Content, Footer } = Layout;

const AdminLayout = () => {
	return (
		<Layout style={{ minHeight: '100vh' }}>
			<Navbar />
			<Content style={{ padding: '0 50px', marginTop: 64 }}>
				<div style={{ background: '#fff', padding: 24, minHeight: 280 }}>
					<Outlet />
				</div>
			</Content>
			<Footer style={{ textAlign: 'center' }}>
				Ecommerce - Administración
			</Footer>
		</Layout>
	);
};

export default AdminLayout;
