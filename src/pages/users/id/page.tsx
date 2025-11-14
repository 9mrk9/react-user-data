import { useParams } from 'react-router';
import type { User } from '../../../types';
import { API_URL } from '../../../constants';
import { useQuery } from '@tanstack/react-query';
import Loading from '../../../components/loading';
import ErrorMessage from '../../../components/error';

const UserPage = () => {
	const { id } = useParams();
	const {
		data: user,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['user', id],
		queryFn: async () => {
			const response = await fetch(`${API_URL}/${id}`);
			if (!response.ok) {
				throw new Error('Hiba a felhasználói adatok lekérésekor');
			}
			return (await response.json()) as User;
		},
	});

	if (isLoading) {
		return <Loading />;
	}

	if (error && !isLoading) {
		return <ErrorMessage message={(error as Error).message} />;
	}

	return (
		<div className='container mt-5 d-flex justify-content-center'>
			<div
				className='card shadow-lg'
				style={{ width: '18rem' }}
			>
				<div className='card-body row-gap-3 d-flex flex-column'>
					<div>
						<h5 className='card-title'>{user?.name}</h5>
						<h6 className='card-subtitle mb-2 text-body-secondary'>
							ID: {user?.id}
						</h6>
					</div>
					<p className='card-text'>Email: {user?.email}</p>
					<p className='card-text'>
						Regisztráció dátuma:{' '}
						{new Date(user!.registrationDate).toLocaleDateString()}
					</p>
				</div>
			</div>
		</div>
	);
};

export default UserPage;
