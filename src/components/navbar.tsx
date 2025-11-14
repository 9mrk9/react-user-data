import clsx from 'clsx';
import { Link, useLocation } from 'react-router';

const Navbar = () => {
	const { pathname: active } = useLocation();
	return (
		<nav className='navbar navbar-expand-lg bg-body-tertiary py-3'>
			<div className='container-fluid'>
				<Link
					className='navbar-brand'
					to='/'
				>
					User Data
				</Link>
				<button
					className='navbar-toggler'
					type='button'
					data-bs-toggle='collapse'
					data-bs-target='#navbarNav'
					aria-controls='navbarNav'
					aria-expanded='false'
					aria-label='Toggle navigation'
				>
					<span className='navbar-toggler-icon'></span>
				</button>
				<div
					className='collapse navbar-collapse'
					id='navbarNav'
				>
					<ul className='navbar-nav'>
						<li className='nav-item'>
							<Link
								to='/'
								className={clsx('nav-link', {
									active: active === '/',
								})}
							>
								Home
							</Link>
						</li>
						<li className='nav-item'>
							<Link
								to='/support'
								className={clsx('nav-link', {
									active: active === '/support',
								})}
							>
								Support
							</Link>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
