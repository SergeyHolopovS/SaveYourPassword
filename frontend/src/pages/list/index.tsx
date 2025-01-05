import styles from './list.module.scss';
import { Delete, Add } from '@icon-park/react';
import { getPasswords } from './getPasswords';
import { useQuery } from 'react-query';

export const List = () => {
	const pswrds = useQuery({
		queryKey: ['passwords'],
		queryFn: getPasswords,
	});
	return (
		<div className={styles.bg}>
			<div className={styles.content}>
				<div className={styles.list}>
					{pswrds.data !== undefined && pswrds.data.length !== 0 ? (
						pswrds.data.map(el => (
							<div className={styles.el} key={el.id}>
								<h1 className={styles.site}>{el.site}</h1>
								<div className={styles.line} />
								<p className={styles.password}>{el.password}</p>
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
