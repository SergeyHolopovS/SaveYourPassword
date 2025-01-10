import { Delete, Add, Copy } from '@icon-park/react';
import { useQuery } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { getPasswords } from './getPasswords';
import styles from './list.module.scss';

export const List = () => {
	const nav = useNavigate();
	const pswrds = useQuery({
		queryKey: ['passwords'],
		queryFn: getPasswords,
		onError: () => {
			localStorage.removeItem('jwt');
			nav('/sign/in');
		},
	});
	const copySmth = async (text: string) => {
		await navigator.clipboard.writeText(text);
		toast.success('Текст скопирован');
	};
	return (
		<div className={styles.bg}>
			<div className={styles.content}>
				<div className={styles.list}>
					{pswrds.data !== undefined && pswrds.data.length !== 0 ? (
						pswrds.data.map(el => (
							<div className={styles.el} key={el.id}>
								<h1 className={styles.site}>
									<p className={styles.siteText}>{el.site}</p>
									<Copy
										strokeWidth={2}
										color="white"
										size={40}
										className={styles.copySite}
										onClick={() => copySmth(el.site)}
									/>
								</h1>
								<div className={styles.line} />
								<p className={styles.password}>
									{el.password}
									<Copy
										strokeWidth={2}
										color="white"
										size={40}
										className={styles.copyPassword}
										onClick={() => copySmth(el.password)}
									/>
								</p>
								<button className={styles.del}>
									<Delete strokeWidth={2} size={40} color="white" />
								</button>
							</div>
						))
					) : (
						<h1 className={styles.no}>Пароли не найдены</h1>
					)}
				</div>
				<div className={styles.new}>
					<input
						type="text"
						className={styles.inputSite}
						placeholder="www.example.com"
					/>
					<div className={styles.line} />
					<input
						type="text"
						className={styles.inputPassword}
						placeholder="passwordExample132"
					/>
					<button className={styles.del}>
						<Add strokeWidth={2} color="white" size={40} />
					</button>
				</div>
			</div>
		</div>
	);
};
