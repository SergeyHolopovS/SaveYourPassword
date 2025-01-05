import { toast } from 'react-toastify';
import styles from './signup.module.scss';
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form';

interface ISingUp {
	username: string;
	password: string;
	confirmPassword: string;
}

export const SignUp = () => {
	const { register, handleSubmit, getValues } = useForm<ISingUp>();
	const onSubmit: SubmitHandler<ISingUp> = data => {
		toast.success('Success');
	};
	const onError: SubmitErrorHandler<ISingUp> = err => {
		toast.error(err.root?.message);
		toast.error(err.username?.message);
		toast.error(err.password?.message);
		toast.error(err.confirmPassword?.message);
	};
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
