function Input({ title, identifier }) {
	return (
		<div className="input-container">
			<label htmlFor={identifier}>{title}</label>
			<input type="text" id={identifier} />
		</div>
	);
}

export default Input;
