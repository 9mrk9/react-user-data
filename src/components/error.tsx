type ErrorProps = {
	message: string;
};

const ErrorMessage = ({ message }: ErrorProps) => {
	return (
		<div className='w-100 text-center text-danger'>
			<h2>An error occurred: {message}</h2>
		</div>
	);
};

export default ErrorMessage;
