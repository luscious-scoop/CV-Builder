import Formsection from './Formsection.jsx';
import Input from './input.jsx';

function Form() {
	return (
		<form>
			<Formsection title={'Personal Details'}>
				<Input
					title={'Full Name'}
					identifier={'name'}
					type={'text'}
					placeholder={'John Doe'}
				></Input>
				<Input
					title={'Email'}
					identifier={'email'}
					type={'email'}
					placeholder={'johndoe@gmaail.com'}
				></Input>
				<Input
					title={'Phone Number'}
					identifier={'number'}
					type={'text'}
					placeholder={'111-555-333'}
				></Input>
				<Input
					title={'Address'}
					identifier={'address'}
					type={'text'}
					placeholder={'london, UK'}
				></Input>
			</Formsection>

			<Formsection title={'Education'}>
				<Input
					title={'School'}
					identifier={'school'}
					type={'text'}
					placeholder={'Enter School/university'}
				></Input>
				<Input
					title={'Degree'}
					identifier={'degree'}
					type={'text'}
					placeholder={'Enter Degree/ Field of study'}
				></Input>
				<Input
					title={'Start Date'}
					identifier={'start-date-education'}
					type={'text'}
					placeholder={'Enter Start Date'}
				></Input>
				<Input
					title={'End Date'}
					identifier={'end-date-education'}
					type={'text'}
					placeholder={'Enter End Date'}
				></Input>
			</Formsection>

			<Formsection title={'Experience'}>
				<Input
					title={'Company Name'}
					identifier={'company'}
					type={'text'}
					placeholder={'Enter Company'}
				></Input>
				<Input
					title={'Position Title'}
					identifier={'position'}
					type={'text'}
					placeholder={'Enter Position Title'}
				></Input>
				<Input
					title={'Start Date'}
					identifier={'start-date-job'}
					type={'text'}
					placeholder={'Enter Start Date'}
				></Input>
				<Input
					title={'End Date'}
					identifier={'end-date-job'}
					type={'text'}
					placeholder={'Enter End Date'}
				></Input>
			</Formsection>
		</form>
	);
}
export default Form;
