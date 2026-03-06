import { useEffect, useState } from 'react';
import { Table, Button, Space, Popconfirm, message, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getProducts, deleteProduct } from '../../services/products';

const ProductList = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const navigate = useNavigate();

	useEffect(() => {
		loadProducts();
	}, []);

	const loadProducts = () => {
		getProducts()
			.then((res) => setProducts(res.data))
			.catch(() => message.error('Error'))
			.finally(() => setLoading(false));
	};

	const handleDelete = (id) => {
		deleteProduct(id)
			.then(() => {
				message.success('Producto eliminado');
				loadProducts();
			})
			.catch(() => message.error('Error al eliminar'));
	};

	const columns = [
		{ title: 'ID', dataIndex: 'id' },
		{
			title: 'Imagen',
			render: (_, r) => (
				<img
					src={r.img}
					style={{ width: 50 }}
				/>
			),
		},
		{ title: 'Título', render: (_, r) => r.title.substring(0, 30) },
		{
			title: 'Precio',
			render: (_, r) => `${r.currency?.format || '$'}${r.price}`,
		},
		{ title: 'Estilo', dataIndex: 'style' },
		{
			title: 'Tallas',
			render: (_, r) => r.sizeList.map((s) => <Tag key={s}>{s}</Tag>),
		},
		{
			title: 'Acciones',
			render: (_, r) => (
				<Space>
					<Button
						icon={<EditOutlined />}
						onClick={() => navigate(`/admin/products/edit/${r.id}`)}
					/>
					<Popconfirm
						title="¿Eliminar?"
						onConfirm={() => handleDelete(r.id)}
					>
						<Button
							icon={<DeleteOutlined />}
							danger
						/>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<div
				style={{
					marginBottom: 16,
					display: 'flex',
					justifyContent: 'space-between',
				}}
			>
				<h2>Productos</h2>
				<Button
					type="primary"
					icon={<PlusOutlined />}
					onClick={() => navigate('/admin/products/new')}
				>
					Nuevo
				</Button>
			</div>
			<Table
				dataSource={products}
				columns={columns}
				rowKey="id"
				loading={loading}
			/>
		</div>
	);
};

export default ProductList;
