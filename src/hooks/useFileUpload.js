import { useState, useCallback, useRef, useEffect } from 'react';

export const useFileUpload = (initialFile = null) => {
	const [file, setFile] = useState(initialFile);
	const [preview, setPreview] = useState(null);
	const fileInputRef = useRef(null);

	const handleFileChange = useCallback((selectedFile) => {
		if (!selectedFile) return;

		setFile(selectedFile);
	}, []);

	const onInputChange = useCallback(
		(e) => {
			const selectedFile = e.target.files?.[0];
			handleFileChange(selectedFile);
		},
		[handleFileChange],
	);

	const resetFile = useCallback(() => {
		setFile(null);
		if (fileInputRef.current) fileInputRef.current.value = '';
	}, []);

	const getFormData = useCallback(() => {
		if (!file) return null;

		const formData = new FormData();
		formData.append('file', file);
		return formData;
	}, [file]);

	useEffect(() => {
		if (!file) return;

		const objectUrl = URL.createObjectURL(file);
		setPreview(objectUrl);

		return () => URL.revokeObjectURL(objectUrl);
	}, [file]);

	return {
		file,
		preview,
		fileInputRef,
		onInputChange,
		resetFile,
		getFormData,
	};
};
