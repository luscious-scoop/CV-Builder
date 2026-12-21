export function PersonalDetails(props) {
	return (
		<div className="personal-details">
			<section className="name-role-information">
				<h1>{props.fullName}</h1>
				<h3>{props.positionTitle}</h3>
			</section>

			<section className="contact-information">
				<p>{props.email}</p>
				<p>{props.number}</p>
				<p>{props.address}</p>
			</section>
		</div>
	);
}

export function Summary({ summary }) {
	return (
		<section className="summary">
			<h2>Summary</h2>
			<p>{summary}</p>
		</section>
	);
}

export function WorkExperience({
	company,
	positionTitle,
	startDate,
	endDate,
	description,
}) {
	return (
		<section className="experience">
			<h2>Experience</h2>

			<div className="exp-details">
				<div className="company-role">
					<h3>{company}</h3>
					<h3>{positionTitle}</h3>
				</div>

				<div className="role-duration">
					<h3>{startDate}</h3>
					<h3>{endDate}</h3>
				</div>
			</div>
			<div className="exp-desc">{description}</div>
		</section>
	);
}

export function Education({ school, degree, startDate, endDate }) {
	return (
		<section className="education">
			<h2>Education</h2>
			<div>
				<div className="education-duration">
					<h3>{startDate}</h3>
					<h3>{endDate}</h3>
				</div>
				<div className="school-degree">
					<h3>{school}</h3>
					<h3>{degree}</h3>
				</div>
			</div>
		</section>
	);
}
