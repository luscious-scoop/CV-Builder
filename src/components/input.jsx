function Input({ title, identifier, type, placeholder }) {
	return (
		<div className="input-container">
			<label htmlFor={identifier}>{title}</label>
			<input type={type} id={identifier} placeholder={placeholder} />
		</div>
	);
}

export default Input;
