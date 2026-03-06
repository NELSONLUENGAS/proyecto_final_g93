import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
	Row,
	Col,
	Image,
	Typography,
	Button,
	Spin,
	Alert,
	Space,
	Tag,
} from 'antd';
import {
	ShoppingCartOutlined,
	HeartOutlined,
	HeartFilled,
} from '@ant-design/icons';
import { getProduct } from '../services/products';
import { useCart } from '../hooks/useCart';
import { useFavorites } from '../hooks/useFavorites';

const { Title, Paragraph, Text } = Typography;

const ProductDetail = () => {
	const { id } = useParams();
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const { addToCart } = useCart();
	const { addFavorite, removeFavorite, isFavorite } = useFavorites();

	useEffect(() => {
		getProduct(id)
			.then((res) => setProduct(res.data))
			.catch(() => setError('Error al cargar producto'))
			.finally(() => setLoading(false));
	}, [id]);

	if (loading) return <Spin size="large" />;
	if (error)
		return (
			<Alert
				message={error}
				type="error"
			/>
		);
	if (!product)
		return (
			<Alert
				message="Producto no encontrado"
				type="warning"
			/>
		);

	const favorite = isFavorite(product.id);

	return (
		<Row
			gutter={[32, 32]}
			style={{ padding: 24 }}
		>
			<Col
				xs={24}
				md={12}
			>
				<Image
					src={product.img}
					alt={product.title}
					style={{ maxHeight: 400 }}
				/>
			</Col>
			<Col
				xs={24}
				md={12}
			>
				<Title level={2}>{product.title}</Title>
				<Text type="secondary">{product.style}</Text>
				<Title
					level={3}
					style={{ color: '#52c41a' }}
				>
					{product.currency?.format || '$'}
					{product.price}
				</Title>
				<Paragraph>{product.description}</Paragraph>
				<Space>
					<Text strong>Tallas:</Text>
					{product.sizeList.map((s) => (
						<Tag key={s}>{s}</Tag>
					))}
				</Space>
				<div style={{ marginTop: 20 }}>
					<Text>Cuotas: {product.installments} meses</Text>
					<br />
					<Text>Envío gratis: {product.isFreeShipping ? 'Sí' : 'No'}</Text>
				</div>
				<Space
					size="middle"
					style={{ marginTop: 20 }}
				>
					<Button
						type="primary"
						size="large"
						icon={<ShoppingCartOutlined />}
						onClick={() => addToCart(product)}
					>
						Añadir al carrito
					</Button>
					<Button
						size="large"
						icon={
							favorite ? (
								<HeartFilled style={{ color: 'red' }} />
							) : (
								<HeartOutlined />
							)
						}
						onClick={() =>
							favorite ? removeFavorite(product.id) : addFavorite(product)
						}
					>
						{favorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
					</Button>
				</Space>
			</Col>
		</Row>
	);
};

export default ProductDetail;
