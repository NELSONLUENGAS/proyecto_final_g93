import { useEffect, useState } from 'react';
import { Row, Col, Spin, Alert } from 'antd';
import { getProducts } from '../services/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		getProducts()
			.then((res) => setProducts(res.data))
			.catch(() => setError('Error al cargar productos'))
			.finally(() => setLoading(false));
	}, []);

	if (loading)
		return (
			<Spin
				size="large"
				style={{ display: 'block', margin: '50px auto' }}
			/>
		);
	if (error)
		return (
			<Alert
				message={error}
				type="error"
			/>
		);

	return (
		<Row gutter={[16, 16]}>
			{products.map((product) => (
				<Col
					key={product.id}
					xs={24}
					sm={12}
					md={8}
					lg={6}
				>
					<ProductCard product={product} />
				</Col>
			))}
		</Row>
	);
};

export default Home;
