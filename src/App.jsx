import './styles/App.css';
import CVEditor from './components/CV.jsx';
import { Display } from './components/display.jsx';
import { useState } from 'react';

function App() {
	const [personalDetails, setPersonalDetails] = useState({
		fullName: '',
		phoneNumber: '',
		address: '',
		email: '',
		summary: '',
	});

	const [education, setEducation] = useState({
		school: '',
		degree: '',
		educationStartDate: '',
		educationEndDate: '',
	});

	const [companies, setCompanies] = useState([
		{
			id: crypto.randomUUID(),
			companyName: '',
			positionTitle: '',
			jobStartDate: '',
			jobEndDate: '',
		},
	]);

	const [displayData, setDisplayData] = useState({
		personalDetails,
		education,
		companies,
	});

	return (
		<main>
			<CVEditor
				personalDetails={personalDetails}
				setPersonalDetails={setPersonalDetails}
				education={education}
				setEducation={setEducation}
				companies={companies}
				setCompanies={setCompanies}
				setDisplayData={setDisplayData}
				displayData={displayData}
			/>

			<Display displayData={displayData} />
		</main>
	);
}

export default App;
