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

	const [companies, setCompanies] = useState([]);

	return (
		<main>
			<CVEditor
				personalDetails={personalDetails}
				setPersonalDetails={setPersonalDetails}
				education={education}
				setEducation={setEducation}
				companies={companies}
				setCompanies={setCompanies}
			/>

			<Display
				personalDetails={personalDetails}
				education={education}
				companies={companies}
			/>
		</main>
	);
}

export default App;
