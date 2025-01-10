import axios from 'axios';
import { createRoot } from 'react-dom/client';
import './styles.css';
import 'react-toastify/ReactToastify.min.css';
import { QueryClient, QueryClientProvider } from 'react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { Error } from './pages/error';
import { List } from './pages/list';
import { Sign } from './pages/sign';
import { SignIn } from './pages/sign/in';
import { SignUp } from './pages/sign/up';
import { RedirectPage } from './redirectPage';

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
		<BrowserRouter>
			<Routes>
				<Route path="*" element={<Error />} />
				<Route index element={<RedirectPage />} />
				<Route path="sign" element={<Sign />}>
					<Route path="in" element={<SignIn />} />
					<Route path="up" element={<SignUp />} />
				</Route>
				<Route path="list" element={<List />} />
			</Routes>
		</BrowserRouter>
	</QueryClientProvider>,
);
