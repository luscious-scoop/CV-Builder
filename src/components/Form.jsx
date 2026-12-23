function Form({ title, children, saveData }) {
	return (
		<>
			<h2>{title}</h2>
			<form action="">{children}</form>
			<button onClick={saveData}>Save</button>
		</>
	);
}
export default Form;
