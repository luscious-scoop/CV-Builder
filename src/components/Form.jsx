function Form({ title, children, saveData }) {
	return (
		<div className="form-container">
			<h2>{title}</h2>
			<form action="">{children}</form>
			<button onClick={saveData}>Save</button>
		</div>
	);
}
export default Form;
