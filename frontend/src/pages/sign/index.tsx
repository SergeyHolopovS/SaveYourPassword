import { Outlet } from 'react-router-dom';
import styles from './sign.module.scss';

export const Sign = () => {
	return (
		<div className={styles.bg}>
			<div className={styles.content}>
				<Outlet />
			</div>
		</div>
	);
};
