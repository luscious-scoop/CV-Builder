import {
	PersonalDetails,
	Summary,
	WorkExperience,
	Education,
} from './CV_Sections.jsx';

export function Display(props) {
	return (
		<div className="display">
			<PersonalDetails personalDetails={props.displayData.personalDetails} />

			<Summary summary={props.displayData.personalDetails.summary} />

			<Education education={props.displayData.education} />

			<WorkExperience companies={props.displayData.companies} />
		</div>
	);
}
