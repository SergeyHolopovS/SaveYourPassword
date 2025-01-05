import { toast } from 'react-toastify';
import styles from './signin.module.scss';
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form';
import { useState } from 'react';

interface ISingIn {
	username: string;
	password: string;
}

export const SignIn = () => {
	let a = 0
	let i = 8
	while(i <= 40) {
		a += 62**i
		i++
	}
	console.log(a*15/60/24/365)
	const { register, handleSubmit } = useForm<ISingIn>();
	const [cd, setCD] = useState<number>(0);
	const onSubmit: SubmitHandler<ISingIn> = data => {
		toast.success('Success');
	};
	const onError: SubmitErrorHandler<ISingIn> = async err => {
		toast.error(err.root?.message);
		toast.error(err.username?.message);
		toast.error(err.password?.message);
        if(err.password || err.root || err.username) return
		let t = 16;
		const interval = setInterval(() => {
			setCD(t - 1);
			t -= 1;
			if (t == 0) clearInterval(interval);
		}, 1000);
	};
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
