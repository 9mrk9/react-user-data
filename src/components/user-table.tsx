import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import type { User } from '../types';
import { API_URL } from '../constants';
import Loading from './loading';
import ErrorMessage from './error';

const UserTable = () => {
	const navigate = useNavigate();
	const {
		data: users,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['users'],
		queryFn: async () => {
			const response = await fetch(`${API_URL}`);
			if (!response.ok) {
				throw new Error('Hiba a felhasználói adatok lekérésekor');
			}
			return (await response.json()) as User[];
		},
	});

	if (isLoading) {
		return <Loading />;
	}
	if (error && !isLoading) {
		return <ErrorMessage message={(error as Error).message} />;
	}

	const handleRowClick = (id: string) => {
		navigate(`/users/${id}`);
	};

	return (
		<table className='table table-striped w-50 mx-auto text-center'>
			<thead>
				<tr>
					<th scope='col'>Name</th>
					<th scope='col'>Email</th>
				</tr>
			</thead>
			<tbody>
				{users?.map((user) => (
					<tr
						key={user.id}
						onClick={() => handleRowClick(user.id.toString())}
						style={{ cursor: 'pointer' }}
					>
						<td scope='row'>{user.name}</td>
						<td>{user.email}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
};

export default UserTable;
