export function PersonalDetails({ personalDetails }) {
	return (
		<div className="personal-details">
			<section className="name-role-information">
				<h1>{personalDetails.fullName}</h1>
			</section>

			<section className="contact-information">
				<p>{personalDetails.email}</p>
				<p>{personalDetails.phoneNumber}</p>
				<p>{personalDetails.address}</p>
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

export function WorkExperience(props) {
	console.log('here is work exp');
	console.log(props.companies);
	return props.companies.map((comp) => {
		return (
			<section className="experience" key={comp.id}>
				<h2>Experience</h2>

				<div className="exp-details">
					<div className="role-duration">
						<h3>{comp.jobStartDate} - </h3>
						<h3>{comp.jobEndDate}</h3>
					</div>
					<div className="company-role">
						<h3>{comp.companyName}</h3>
						<h3>{comp.positionTitle}</h3>
					</div>
				</div>
				{/* <div className="exp-desc">{description}</div> */}
			</section>
		);
	});
}

export function Education({ education }) {
	return (
		<section className="education">
			<h2>Education</h2>
			<div>
				<div className="education-duration">
					<h3>{education.educationStartDate} - </h3>
					<h3>{education.educationEndDate}</h3>
				</div>
				<div className="school-degree">
					<h3>{education.school}</h3>
					<h3>{education.degree}</h3>
				</div>
			</div>
		</section>
	);
}
