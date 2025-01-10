import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form';
import { useMutation } from 'react-query';
import { redirect, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { registerFn } from './register';
import styles from './signup.module.scss';

interface ISingUp {
	username: string;
	password: string;
	confirmPassword: string;
}

export const SignUp = () => {
	const nav = useNavigate();
	const { register, handleSubmit } = useForm<ISingUp>();
	const mutation = useMutation({
		mutationFn: ({
			username,
			password,
		}: {
			username: string;
			password: string;
		}) => registerFn({ username, password }),
		mutationKey: 'register',
	});
	const onSubmit: SubmitHandler<ISingUp> = async data => {
		const res = (
			await mutation.mutateAsync({
				username: data.username,
				password: data.password,
			})
		).status;
		if (res === 200) {
			toast.success('Success');
			redirect('/sign/in');
		} else toast.error('Ошибка сервера');
	};
	const onError: SubmitErrorHandler<ISingUp> = err => {
		toast.error(err.root?.message);
		toast.error(err.username?.message);
		toast.error(err.password?.message);
		toast.error(err.confirmPassword?.message);
	};
	useEffect(() => {
		if (localStorage.getItem('jwt') !== null) nav('/list');
	}, []);
	return (
		<>
			<form className={styles.form} onSubmit={handleSubmit(onSubmit, onError)}>
				<h1 className={styles.header}>Регистрация</h1>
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
					<div className={styles['form-el']}>
						<label className={styles['form-label']}>Подтвердить пароль</label>
						<input
							type="text"
							className={styles['form-input']}
							{...register('confirmPassword', {
								validate: (value, formValues) =>
									value === formValues.password || 'Пароли не совпадают',
								required: { value: true, message: 'Подтвердите пароль' },
							})}
						/>
					</div>
				</div>
				<button type="submit" className={styles.submit}>
					Зарегистрироваться
				</button>
			</form>
		</>
	);
};
