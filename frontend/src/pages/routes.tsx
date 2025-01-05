import { createBrowserRouter, Link } from 'react-router-dom';
import { Sign } from './sign';
import { SignIn } from './sign/in';
import { SignUp } from './sign/up';
import { List } from './list';

export const router = createBrowserRouter([
	{
		path: '/',
		element: (
			<>
				<Link to={'/sign/in'}>Sing In</Link>
				<Link to={'/sign/up'}>Sign Up</Link>
			</>
		),
	},
	{
		path: '/sign',
		element: <Sign />,
		children: [
			{
				path: '/sign/in',
				element: <SignIn />,
			},
			{
				path: '/sign/up',
				element: <SignUp />,
			},
		],
	},
	{
		path: '/list',
		element: <List />,
	},
]);
