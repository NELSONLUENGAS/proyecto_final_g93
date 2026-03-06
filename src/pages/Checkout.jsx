import { Card, Button, Result } from 'antd';
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
	const { totalPrice, clearCart } = useCart();
	const navigate = useNavigate();

	const handleConfirm = () => {
		clearCart();
		navigate('/');
	};

	return (
		<Card title="Checkout">
			<Result
				status="success"
				title="¡Compra simulada!"
				subTitle={`Total pagado: $${totalPrice.toFixed(2)}`}
				extra={[
					<Button
						type="primary"
						onClick={handleConfirm}
					>
						Volver al inicio
					</Button>,
				]}
			/>
		</Card>
	);
};

export default Checkout;
