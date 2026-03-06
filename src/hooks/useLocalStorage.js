import { useState, useEffect } from 'react';
import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_CRYPTO_SECRET;
const encrypt = (data) =>
	CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
const decrypt = (ciphertext) => {
	try {
		const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
		return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
	} catch {
		return null;
	}
};

export const useLocalStorage = (key, initialValue, encryptData = false) => {
	const [storedValue, setStoredValue] = useState(() => {
		try {
			const item = localStorage.getItem(key);
			if (item) return encryptData ? decrypt(item) : JSON.parse(item);
			return initialValue instanceof Function ? initialValue() : initialValue;
		} catch {
			return initialValue;
		}
	});

	useEffect(() => {
		try {
			if (storedValue === undefined || storedValue === null) {
				localStorage.removeItem(key);
				return;
			}

			const valueToStore = encryptData
				? encrypt(storedValue)
				: JSON.stringify(storedValue);
			localStorage.setItem(key, valueToStore);
		} catch (error) {
			console.error('Error saving to localStorage', error);
		}
	}, [key, storedValue, encryptData]);

	const removeValue = () => {
		setStoredValue(undefined);
		localStorage.removeItem(key);
	};

	return [storedValue, setStoredValue, removeValue];
};

export const encryptData = encrypt;
export const decryptData = decrypt;
