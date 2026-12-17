import Form from './Form.jsx';
import { useState } from 'react';

function CV() {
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
			<Form
				fullName={fullName}
				setFullName={(e) => setFullName(e.target.value)}
				number={number}
				setNumber={(e) => setNumber(e.target.value)}
				email={email}
				setEmail={(e) => setEmail(e.target.value)}
				address={address}
				setAddress={(e) => setAddress(e.target.value)}
				school={school}
				setSchool={(e) => setSchool(e.target.value)}
				degree={degree}
				setDegree={(e) => setDegree(e.target.value)}
				educationStartDate={educationStartDate}
				setEducationStartDate={(e) => setEducationStartDate(e.target.value)}
				educationEndDate={educationEndDate}
				setEducationEndDate={(e) => setEducationEndDate(e.target.value)}
				company={company}
				setCompany={(e) => setCompany(e.target.value)}
				positionTitle={positionTitle}
				setPositionTitle={(e) => setPositionTitle(e.target.value)}
				jobStartDate={jobStartDate}
				setJobStartDate={(e) => setJobStartDate(e.target.value)}
				jobEndDate={jobEndDate}
				setJobEndDate={(e) => setJobEndDate(e.target.value)}
			></Form>

			<h1>{fullName}</h1>
			<h1>{email}</h1>
			<h1>{address}</h1>
			<h1>{number}</h1>
			<h1>{school}</h1>
			<h1>{degree}</h1>
			<h1>{educationStartDate}</h1>
			<h1>{educationEndDate}</h1>
			<h1>{company}</h1>
			<h1>{jobStartDate}</h1>
			<h1>{jobEndDate}</h1>
			<h1>{positionTitle}</h1>
		</>
	);
}

export default CV;
