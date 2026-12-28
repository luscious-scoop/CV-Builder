function Input({ title, identifier, type, placeholder, onchange, value }) {
	return (
		<div className="input-container">
			<label htmlFor={identifier}>{title}</label>
			<input
				type={type}
				id={identifier}
				placeholder={placeholder}
				onChange={onchange}
				value={value}
				name={identifier}
				required={true}
			/>
		</div>
	);
}

export default Input;
