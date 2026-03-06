import { Row, Col, Card, Button, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';

const Favorites = () => {
	const { favorites, removeFavorite } = useFavorites();

	const handleRemove = (id) => {
		removeFavorite(id);
		message.info('Eliminado de favoritos');
	};

	if (favorites.length === 0) return <h2>No tienes favoritos</h2>;

	return (
		<div>
			<h2>Mis Favoritos</h2>
			<Row gutter={[16, 16]}>
				{favorites.map((p) => (
					<Col
						key={p.id}
						xs={24}
						sm={12}
						md={8}
						lg={6}
					>
						<Card
							cover={
								<img
									src={p.img}
									style={{ height: 200, objectFit: 'contain' }}
								/>
							}
							actions={[
								<Link to={`/product/${p.id}`}>Ver detalle</Link>,
								<Button
									icon={<DeleteOutlined />}
									danger
									onClick={() => handleRemove(p.id)}
								>
									Eliminar
								</Button>,
							]}
						>
							<Card.Meta
								title={p.title.substring(0, 30)}
								description={`$${p.price}`}
							/>
						</Card>
					</Col>
				))}
			</Row>
		</div>
	);
};

export default Favorites;
