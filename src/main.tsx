import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Support from './pages/support/page';
import Home from './pages/page';
import RootLayout from './layout';
import UserPage from './pages/users/id/page';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

document.documentElement.setAttribute('data-bs-theme', 'dark');

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<Routes>
					<Route element={<RootLayout />}>
						<Route
							index
							element={<Home />}
						/>
						<Route
							path='support'
							element={<Support />}
						/>
						<Route
							path='/users/:id'
							element={<UserPage />}
						/>
					</Route>
				</Routes>
			</BrowserRouter>
		</QueryClientProvider>
	</StrictMode>
);
