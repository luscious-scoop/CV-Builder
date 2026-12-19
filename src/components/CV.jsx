import Form from './Form.jsx';
import { useState } from 'react';
import Input from './input.jsx';

function CVEditor() {
	const [fullName, setFullName] = useState('');
	const [number, setNumber] = useState('');
	const [email, setEmail] = useState('');
	const [address, setAddress] = useState('');
	const [school, setSchool] = useState('');
	const [degree, setDegree] = useState('');
	const [educationStartDate, setEducationStartDate] = useState('');
	const [educationEndDate, setEducationEndDate] = useState('');
	const [company, setCompany] = useState('');
	const [positionTitle, setPositionTitle] = useState('');
	const [jobStartDate, setJobStartDate] = useState('');
	const [jobEndDate, setJobEndDate] = useState('');

	return (
		<>
			<Form title={'Personal details'}>
				<Input
					title={'Full Name'}
					identifier={'name'}
					type={'text'}
					placeholder={'John Doe'}
					onchange={(e) => setFullName(e.target.value)}
					value={fullName}
				/>
				<Input
					title={'Email'}
					identifier={'email'}
					type={'email'}
					placeholder={'johndoe@gmail.com'}
					onchange={(e) => setEmail(e.target.value)}
					value={email}
				/>
				<Input
					title={'Phone Number'}
					identifier={'number'}
					type={'text'}
					placeholder={'111-55-777'}
					onchange={(e) => setNumber(e.target.value)}
					value={number}
				/>
				<Input
					title={'Address'}
					identifier={'address'}
					type={'text'}
					placeholder={'London, UK'}
					onchange={(e) => setAddress(e.target.value)}
					value={address}
				/>
			</Form>

			<Form title={'Education'}>
				<Input
					title={'Institute'}
					identifier={'institute'}
					type={'text'}
					placeholder={'Enter school/university'}
					onchange={(e) => setSchool(e.target.value)}
					value={school}
				/>
				<Input
					title={'Degree'}
					identifier={'degree'}
					type={'text'}
					placeholder={'Enter degree/field of study'}
					onchange={(e) => setDegree(e.target.value)}
					value={degree}
				/>
				<Input
					title={'Start Date'}
					identifier={'educationStartDate'}
					type={'text'}
					placeholder={'Enter Start Date'}
					onchange={(e) => setEducationStartDate(e.target.value)}
					value={educationStartDate}
				/>
				<Input
					title={'End Date'}
					identifier={'educationEndDate'}
					type={'text'}
					placeholder={'Enter End Date'}
					onchange={(e) => setEducationEndDate(e.target.value)}
					value={educationEndDate}
				/>
			</Form>

			<Form title={'Experience'}>
				<Input
					title={'Company Name'}
					identifier={'company'}
					type={'text'}
					placeholder={'Enter Company Name'}
					onchange={(e) => setCompany(e.target.value)}
					value={company}
				/>
				<Input
					title={'Position Title'}
					identifier={'positionTitle'}
					type={'email'}
					placeholder={'Enter position  title'}
					onchange={(e) => setPositionTitle(e.target.value)}
					value={positionTitle}
				/>
				<Input
					title={' Start Date'}
					identifier={'jobStartDate'}
					type={'text'}
					placeholder={'Enter start date'}
					onchange={(e) => setJobStartDate(e.target.value)}
					value={jobStartDate}
				/>
				<Input
					title={'End Date'}
					identifier={'jobEndDate'}
					type={'text'}
					placeholder={'Enter end date'}
					onchange={(e) => setJobEndDate(e.target.value)}
					value={jobEndDate}
				/>
			</Form>
		</>
	);
}

export default CVEditor;
