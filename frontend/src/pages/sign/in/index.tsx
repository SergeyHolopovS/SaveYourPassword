import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form';
import { useMutation } from 'react-query';
import { redirect, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { loginFn } from './login';
import styles from './signin.module.scss';

interface ISingIn {
	username: string;
	password: string;
}

export const SignIn = () => {
	const { register, handleSubmit } = useForm<ISingIn>();
	const [cd, setCD] = useState<number>(0);
	const nav = useNavigate();
	const mutation = useMutation({
		mutationFn: ({
			username,
			password,
		}: {
			username: string;
			password: string;
		}) => loginFn({ username, password }),
		mutationKey: 'login',
	});
	const onSubmit: SubmitHandler<ISingIn> = async formData => {
		const { data, status } = await mutation.mutateAsync({
			username: formData.username,
			password: formData.password,
		});
		if (status === 200 && data !== undefined) {
			toast.success('Success');
			localStorage.setItem('jwt', data);
			redirect('/list');
		} else toast.error('Ошибка сервера');
	};
	const onError: SubmitErrorHandler<ISingIn> = async err => {
		toast.error(err.root?.message);
		toast.error(err.username?.message);
		toast.error(err.password?.message);
		if (err.password || err.root || err.username) return;
		let t = 16;
		const interval = setInterval(() => {
			setCD(t - 1);
			t -= 1;
			if (t == 0) clearInterval(interval);
		}, 1000);
	};
	useEffect(() => {
		if (localStorage.getItem('jwt') !== null) nav('/list');
	}, []);
	return (
		<>
			<form className={styles.form} onSubmit={handleSubmit(onSubmit, onError)}>
				<h1 className={styles.header}>Вход</h1>
				<div className={styles['form-els']}>
					<div className={styles['form-el']}>
						<label className={styles['form-label']}>Имя пользователя</label>
						<input
							type="text"
							className={styles['form-input']}
							{...register('username', {
								pattern: {
									value: /[A-Za-z1-9]/,
									message: 'Разрешены только цифры и английские буквы',
								},
								required: { value: true, message: 'Имя обязательно' },
								minLength: { value: 4, message: 'Имя слишком короткое' },
								maxLength: { value: 12, message: 'Имя слишком длинное' },
							})}
						/>
					</div>
					<div className={styles['form-el']}>
						<label className={styles['form-label']}>Пароль</label>
						<input
							type="text"
							className={styles['form-input']}
							{...register('password', {
								pattern: {
									value: /[A-Za-z1-9]/,
									message: 'Разрешены только цифры и английские буквы',
								},
								required: { value: true, message: 'Пароль обязателен' },
								minLength: { value: 8, message: 'Пароль слишком короткий' },
								maxLength: { value: 40, message: 'Пароль слишком длинный' },
							})}
						/>
					</div>
				</div>
				<button type="submit" className={styles.submit} disabled={cd != 0}>
					{cd == 0 ? 'Войти' : `Подождите ${cd > 9 ? cd : '0' + cd} сек.`}
				</button>
			</form>
		</>
	);
};
