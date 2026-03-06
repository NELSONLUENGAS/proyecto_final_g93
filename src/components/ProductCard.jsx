import { Card, Button, message } from 'antd';
import {
	ShoppingCartOutlined,
	HeartOutlined,
	HeartFilled,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useFavorites } from '../hooks/useFavorites';

const { Meta } = Card;

const ProductCard = ({ product }) => {
	const { addToCart } = useCart();
	const { addFavorite, removeFavorite, isFavorite } = useFavorites();

	const favorite = isFavorite(product.id);

	const handleFavorite = () => {
		if (favorite) {
			removeFavorite(product.id);
			message.info('Eliminado de favoritos');
		} else {
			addFavorite(product);
			message.success('Añadido a favoritos');
		}
	};

	const handleAddToCart = () => {
		addToCart(product);
		message.success('Producto añadido al carrito');
	};

	return (
		<Card
			hoverable
			cover={
				<img
					alt={product.title}
					src={product.img}
					style={{ height: 200, objectFit: 'contain', padding: 20 }}
				/>
			}
			actions={[
				<Button
					type="text"
					icon={<ShoppingCartOutlined />}
					onClick={handleAddToCart}
				>
					Añadir
				</Button>,
				<Button
					type="text"
					icon={
						favorite ? (
							<HeartFilled style={{ color: 'red' }} />
						) : (
							<HeartOutlined />
						)
					}
					onClick={handleFavorite}
				>
					{favorite ? 'Quitar' : 'Favorito'}
				</Button>,
				<Link to={`/product/${product.id}`}>Ver detalle</Link>,
			]}
		>
			<Meta
				title={
					product.title.length > 30
						? product.title.substring(0, 30) + '...'
						: product.title
				}
				description={`${product.currency?.format || '$'}${product.price}`}
			/>
		</Card>
	);
};

export default ProductCard;
