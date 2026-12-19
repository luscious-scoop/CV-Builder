function Form({ title, children }) {
	return (
		<>
			<h2>{title}</h2>
			<form action="">{children}</form>
		</>
	);
}
export default Form;
