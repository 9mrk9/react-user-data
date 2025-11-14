import { Outlet } from 'react-router';
import Navbar from './components/navbar';

const RootLayout = () => {
	return (
		<main className='d-flex min-vh-100 flex-column w-100 row-gap-4'>
			<Navbar />
			<Outlet />
		</main>
	);
};

export default RootLayout;
