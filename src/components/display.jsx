import {
	PersonalDetails,
	Summary,
	WorkExperience,
	Education,
} from './CV_Sections.jsx';

export function Display(props) {
	return (
		<div className="display">
			<PersonalDetails
				fullName={props.fullName}
				email={props.email}
				number={props.number}
				address={props.address}
			/>

			<Summary summary={props.summary} />

			<Education
				school={props.school}
				degree={props.degree}
				startDate={props.educationStartDate}
				endDate={props.educationEndDate}
			/>

			<WorkExperience companies={props.companies} />
		</div>
	);
}
