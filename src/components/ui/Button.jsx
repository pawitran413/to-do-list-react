const Button = ({ children, type }) => {
	return (
		<button type={type} className="bg-[#3c83f6] px-5 text-white rounded-lg">
			{children}
		</button>
	);
};

export default Button;
