import { Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useFileUpload } from '../hooks/useFileUpload';

const FileUploader = ({ onFileSelect, initialPreview, accept = 'image/*' }) => {
	const { preview, fileInputRef, onInputChange } = useFileUpload();

	const handleFileChange = (e) => {
		onInputChange(e);
		if (e.target.files[0]) onFileSelect(e.target.files[0]);
	};

	return (
		<div>
			<input
				type="file"
				ref={fileInputRef}
				onChange={handleFileChange}
				accept={accept}
				style={{ display: 'none' }}
			/>
			<Button
				icon={<UploadOutlined />}
				onClick={() => fileInputRef.current.click()}
			>
				Seleccionar imagen
			</Button>
			{(preview || initialPreview) && (
				<div style={{ marginTop: 10 }}>
					<img
						src={preview || initialPreview}
						alt="Preview"
						style={{ maxWidth: '100%', maxHeight: 150 }}
					/>
				</div>
			)}
		</div>
	);
};

export default FileUploader;
