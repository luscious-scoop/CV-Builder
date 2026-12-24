import './styles/App.css';
import CVEditor from './components/CV.jsx';
import { Display } from './components/display.jsx';
import { useState } from 'react';

function App() {
	const [fullName, setFullName] = useState('');
	const [number, setNumber] = useState('');
	const [email, setEmail] = useState('');
	const [address, setAddress] = useState('');
	const [summary, setSummary] = useState('');
	const [school, setSchool] = useState('');
	const [degree, setDegree] = useState('');
	const [educationStartDate, setEducationStartDate] = useState('');
	const [educationEndDate, setEducationEndDate] = useState('');
	const [company, setCompany] = useState('');
	const [positionTitle, setPositionTitle] = useState('');
	const [jobStartDate, setJobStartDate] = useState('');
	const [jobEndDate, setJobEndDate] = useState('');

	const [data, setData] = useState({});

	function SaveData() {
		setData({
			fullName,
			number,
			email,
			address,
			summary,
			school,
			degree,
			educationStartDate,
			educationEndDate,
			company,
			positionTitle,
			jobStartDate,
			jobEndDate,
		});
	}

	return (
		<main>
			<CVEditor
				fullName={fullName}
				setFullName={setFullName}
				number={number}
				setNumber={setNumber}
				email={email}
				setEmail={setEmail}
				address={address}
				setAddress={setAddress}
				summary={summary}
				setSummary={setSummary}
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
				saveData={SaveData}
			/>

			<Display
				fullName={data.fullName}
				email={data.email}
				number={data.number}
				positionTitle={data.positionTitle}
				address={data.address}
				summary={data.summary}
				school={data.school}
				degree={data.degree}
				educationStartDate={data.educationStartDate}
				educationEndDate={data.educationEndDate}
				company={data.company}
				jobStartDate={data.jobStartDate}
				jobEndDate={data.jobEndDate}
			/>
		</main>
	);
}

export default App;
