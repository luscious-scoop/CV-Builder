function Form({ title, children, saveDisplayData }) {
	return (
		<div className="form-container">
			<h2>{title}</h2>
			<form action="">{children}</form>
			<button onClick={saveDisplayData}>Save</button>
		</div>
	);
}
export default Form;
