import axios from 'axios';
import { createRoot } from 'react-dom/client';
import './styles.css';
import 'react-toastify/ReactToastify.min.css';
import { QueryClient, QueryClientProvider } from 'react-query';
import { RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { router } from './pages/routes';

const client = new QueryClient();

axios.defaults.baseURL = 'http://localhost:8080/api/';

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
