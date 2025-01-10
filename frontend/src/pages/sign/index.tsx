import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import styles from './sign.module.scss';

export const Sign = () => {
	const source = useLocation().pathname;
	const nav = useNavigate();
	useEffect(() => {
		if (source === '/sign') nav('/sign/in');
	}, []);
	return (
		<div className={styles.bg}>
			<div className={styles.content}>
				<Outlet />
			</div>
		</div>
	);
};
