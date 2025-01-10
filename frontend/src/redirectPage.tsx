import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const RedirectPage = () => {
	const nav = useNavigate();
	useEffect(() => nav('/sign/in'), []);
	return (
		<div className="flex items-center justify-center h-screen text-4xl">
			Redirecting...
		</div>
	);
};
