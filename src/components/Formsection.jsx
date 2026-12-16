function Formsection({ title, children }) {
	return (
		<section>
			<h2 className="section-title">{title}</h2>

			<div className="section-inputs">{children}</div>
		</section>
	);
}

export default Formsection;
