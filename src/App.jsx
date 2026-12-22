import './styles/App.css';
import CVEditor from './components/CV.jsx';
import { Display } from './components/display.jsx';
import { useState } from 'react';

function App() {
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
			<CVEditor
				fullName={fullName}
				setFullName={setFullName}
				number={number}
				setNumber={setNumber}
				email={email}
				setEmail={setEmail}
				address={address}
				setAddress={setAddress}
				school={school}
				setSchool={setSchool}
				degree={degree}
				setDegree={setDegree}
				educationStartDate={educationStartDate}
				setEducationStartDate={setEducationStartDate}
				educationEndDate={educationEndDate}
				setEducationEndDate={setEducationEndDate}
				company={company}
				setCompany={setCompany}
				positionTitle={positionTitle}
				setPositionTitle={setPositionTitle}
				jobStartDate={jobStartDate}
				setJobStartDate={setJobStartDate}
				jobEndDate={jobEndDate}
				setJobEndDate={setJobEndDate}
			/>

			<Display
				fullName={fullName}
				email={email}
				number={number}
				positionTitle={positionTitle}
				address={address}
			/>
		</>
	);
}

export default App;
