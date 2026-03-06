import { useEffect, useState } from 'react';
import {
	Form,
	Input,
	InputNumber,
	Button,
	Select,
	Switch,
	message,
	Spin,
} from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import {
	getProduct,
	createProduct,
	updateProduct,
} from '../../services/products';
import FileUploader from '../../components/FileUploader';

const { Option } = Select;

const ProductForm = () => {
	const [form] = Form.useForm();
	const [loading, setLoading] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [selectedFile, setSelectedFile] = useState(null);
	const navigate = useNavigate();
	const { id } = useParams();
	const isEditing = !!id;

	useEffect(() => {
		if (isEditing) {
			setLoading(true);
			getProduct(id)
				.then((res) => {
					form.setFieldsValue({
						...res.data,
						currencyId: res.data.currency?.id,
						currencyFormat: res.data.currency?.format,
					});
				})
				.catch(() => message.error('Error'))
				.finally(() => setLoading(false));
		}
	}, [id]);

	const onFinish = (values) => {
		setSubmitting(true);
		const productData = {
			title: values.title,
			description: values.description,
			style: values.style,
			price: values.price,
			currency: { id: values.currencyId, format: values.currencyFormat },
			installments: values.installments,
			isFreeShipping: values.isFreeShipping,
			sizeList: values.sizeList || [],
			img: selectedFile ? URL.createObjectURL(selectedFile) : values.img,
		};
		const action = isEditing
			? updateProduct(id, productData)
			: createProduct(productData);
		action
			.then(() => {
				message.success(
					`Producto ${isEditing ? 'actualizado' : 'creado'} (simulado)`,
				);
				navigate('/admin/products');
			})
			.catch(() => message.error('Error'))
			.finally(() => setSubmitting(false));
	};

	if (loading) return <Spin />;

	return (
		<div style={{ maxWidth: 600, margin: '0 auto' }}>
			<h2>{isEditing ? 'Editar' : 'Nuevo'} Producto</h2>
			<Form
				form={form}
				layout="vertical"
				onFinish={onFinish}
			>
				<Form.Item
					name="title"
					label="Título"
					rules={[{ required: true }]}
				>
					<Input />
				</Form.Item>
				<Form.Item
					name="price"
					label="Precio"
					rules={[{ required: true }]}
				>
					<InputNumber
						min={0}
						step={0.01}
						style={{ width: '100%' }}
					/>
				</Form.Item>
				<Form.Item
					name="description"
					label="Descripción"
				>
					<Input.TextArea rows={4} />
				</Form.Item>
				<Form.Item
					name="style"
					label="Estilo"
				>
					<Input />
				</Form.Item>
				<Form.Item
					name="sizeList"
					label="Tallas"
				>
					<Select
						mode="tags"
						tokenSeparators={[',']}
					/>
				</Form.Item>
				<Form.Item
					name="currencyId"
					label="Moneda ID"
					initialValue="USD"
				>
					<Input />
				</Form.Item>
				<Form.Item
					name="currencyFormat"
					label="Formato"
					initialValue="$"
				>
					<Input />
				</Form.Item>
				<Form.Item
					name="installments"
					label="Cuotas"
					initialValue={1}
				>
					<InputNumber min={1} />
				</Form.Item>
				<Form.Item
					name="isFreeShipping"
					label="Envío gratis"
					valuePropName="checked"
				>
					<Switch />
				</Form.Item>
				<Form.Item label="Imagen">
					<FileUploader
						onFileSelect={setSelectedFile}
						initialPreview={isEditing ? form.getFieldValue('img') : null}
					/>
				</Form.Item>
				<Form.Item>
					<Button
						type="primary"
						htmlType="submit"
						loading={submitting}
					>
						{isEditing ? 'Actualizar' : 'Crear'}
					</Button>
					<Button
						style={{ marginLeft: 8 }}
						onClick={() => navigate('/admin/products')}
					>
						Cancelar
					</Button>
				</Form.Item>
			</Form>
		</div>
	);
};

export default ProductForm;
