import { createRoot } from 'react-dom/client';

import './styles.css';
import 'react-toastify/ReactToastify.min.css';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { router } from './pages/routes';
import { ToastContainer } from 'react-toastify';

const client = new QueryClient();

createRoot(document.getElementById('root')!).render(
	<QueryClientProvider client={client}>
		<ToastContainer
			theme="dark"
			pauseOnHover={false}
			position="top-center"
			autoClose={5000}
			closeButton={false}
			closeOnClick
		/>
		<RouterProvider router={router} />
	</QueryClientProvider>,
);
