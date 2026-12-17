import Formsection from './Formsection.jsx';
import Input from './input.jsx';

function Form(props) {
	return (
		<form>
			<Formsection title={'Personal Details'}>
				<Input
					title={'Full Name'}
					identifier={'name'}
					type={'text'}
					placeholder={'John Doe'}
					onchange={props.setFullName}
					value={props.name}
				></Input>
				<Input
					title={'Email'}
					identifier={'email'}
					type={'email'}
					placeholder={'johndoe@gmaail.com'}
					onchange={props.setEmail}
					value={props.email}
				></Input>
				<Input
					title={'Phone Number'}
					identifier={'number'}
					type={'text'}
					placeholder={'111-555-333'}
					onchange={props.setNumber}
					value={props.number}
				></Input>
				<Input
					title={'Address'}
					identifier={'address'}
					type={'text'}
					placeholder={'london, UK'}
					onchange={props.setAddress}
					value={props.address}
				></Input>
			</Formsection>

			<Formsection title={'Education'}>
				<Input
					title={'School'}
					identifier={'school'}
					type={'text'}
					placeholder={'Enter School/university'}
					onchange={props.setSchool}
					value={props.school}
				></Input>
				<Input
					title={'Degree'}
					identifier={'degree'}
					type={'text'}
					placeholder={'Enter Degree/ Field of study'}
					onchange={props.setDegree}
					value={props.degree}
				></Input>
				<Input
					title={'Start Date'}
					identifier={'start-date-education'}
					type={'text'}
					placeholder={'Enter Start Date'}
					onchange={props.setEducationStartDate}
					value={props.educationStartDate}
				></Input>
				<Input
					title={'End Date'}
					identifier={'end-date-education'}
					type={'text'}
					placeholder={'Enter End Date'}
					onchange={props.setEducationEndDate}
					value={props.educationEndDate}
				></Input>
			</Formsection>

			<Formsection title={'Experience'}>
				<Input
					title={'Company Name'}
					identifier={'company'}
					type={'text'}
					placeholder={'Enter Company'}
					onchange={props.setCompany}
					value={props.company}
				></Input>
				<Input
					title={'Position Title'}
					identifier={'position'}
					type={'text'}
					placeholder={'Enter Position Title'}
					onchange={props.setPositionTitle}
					value={props.positionTitle}
				></Input>
				<Input
					title={'Start Date'}
					identifier={'start-date-job'}
					type={'text'}
					placeholder={'Enter Start Date'}
					onchange={props.setJobStartDate}
					value={props.jobStartDate}
				></Input>
				<Input
					title={'End Date'}
					identifier={'end-date-job'}
					type={'text'}
					placeholder={'Enter End Date'}
					onchange={props.setJobEndDate}
					value={props.jobEndDate}
				></Input>
			</Formsection>
		</form>
	);
}
export default Form;
