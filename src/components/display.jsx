import { PersonalDetails } from './CV_Sections';

export function Display(props) {
	return (
		<PersonalDetails
			fullName={props.fullName}
			positionTitle={props.positionTitle}
			email={props.email}
			number={props.number}
			address={props.address}
		/>
	);
}
