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
	const [companies, setCompanies] = useState([]);

	const [data, setData] = useState({
		fullName,
		number,
		email,
		address,
		summary,
		school,
		degree,
		educationStartDate,
		educationEndDate,
		companies,
	});

	function saveCompany(newCompany) {
		setCompanies([...companies, newCompany]);
	}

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
			companies,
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
				companies={companies}
				setCompanies={saveCompany}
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
				companies={data.companies}
			/>
		</main>
	);
}

export default App;
