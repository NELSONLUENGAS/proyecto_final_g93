import {
	Table,
	Button,
	InputNumber,
	Space,
	Typography,
	Modal,
	message,
} from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const Cart = () => {
	const {
		cart,
		removeFromCart,
		updateQuantity,
		clearCart,
		totalItems,
		totalPrice,
	} = useCart();
	const navigate = useNavigate();

	const handlePurchase = () => {
		Modal.confirm({
			title: 'Confirmar compra',
			content: `Total: $${totalPrice.toFixed(2)}`,
			onOk() {
				message.success('Compra simulada');
				clearCart();
				navigate('/checkout');
			},
		});
	};

	const columns = [
		{
			title: 'Producto',
			dataIndex: 'title',
			render: (t, r) => (
				<Space>
					<img
						src={r.img}
						style={{ width: 50 }}
					/>
					<span>{t.substring(0, 30)}</span>
				</Space>
			),
		},
		{ title: 'Precio', dataIndex: 'price', render: (p) => `$${p}` },
		{
			title: 'Cantidad',
			render: (_, r) => (
				<InputNumber
					min={1}
					value={r.quantity}
					onChange={(v) => updateQuantity(r.id, v)}
				/>
			),
		},
		{
			title: 'Subtotal',
			render: (_, r) => `$${(r.price * r.quantity).toFixed(2)}`,
		},
		{
			title: 'Acción',
			render: (_, r) => (
				<Button
					icon={<DeleteOutlined />}
					danger
					onClick={() => removeFromCart(r.id)}
				/>
			),
		},
	];

	if (cart.length === 0) return <Title level={3}>Carrito vacío</Title>;

	return (
		<div>
			<Title level={2}>Carrito ({totalItems} items)</Title>
			<Table
				dataSource={cart}
				columns={columns}
				rowKey="id"
				pagination={false}
				footer={() => (
					<div style={{ display: 'flex', justifyContent: 'flex-end', gap: 16 }}>
						<Text strong>Total: ${totalPrice.toFixed(2)}</Text>
						<Button
							type="primary"
							icon={<ShoppingOutlined />}
							onClick={handlePurchase}
						>
							Finalizar compra
						</Button>
						<Button
							danger
							onClick={clearCart}
						>
							Vaciar
						</Button>
					</div>
				)}
			/>
		</div>
	);
};

export default Cart;
