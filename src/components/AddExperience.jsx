import Form from './Form';
import Input from './input';
import { useState } from 'react';

export default function AddExperience(props) {
	const [forms, setForms] = useState([{ id: crypto.randomUUID() }]);

	return (
		<div>
			{forms.map((form) => {
				return (
					<Form title={'Experience'} saveData={props.saveData} key={form.id}>
						<Input
							title={'Company Name'}
							identifier={'company'}
							type={'text'}
							placeholder={'Enter Company Name'}
							onchange={(e) => props.setCompany(e.target.value)}
							value={props.company}
						/>
						<Input
							title={'Position Title'}
							identifier={'positionTitle'}
							type={'email'}
							placeholder={'Enter position  title'}
							onchange={(e) => props.setPositionTitle(e.target.value)}
							value={props.positionTitle}
						/>
						<Input
							title={' Start Date'}
							identifier={'jobStartDate'}
							type={'text'}
							placeholder={'Enter start date'}
							onchange={(e) => props.setJobStartDate(e.target.value)}
							value={props.jobStartDate}
						/>
						<Input
							title={'End Date'}
							identifier={'jobEndDate'}
							type={'text'}
							placeholder={'Enter end date'}
							onchange={(e) => props.setJobEndDate(e.target.value)}
							value={props.jobEndDate}
						/>
					</Form>
				);
			})}

			<button
				onClick={() =>
					setForms([
						...forms,
						{
							id: crypto.randomUUID(),
						},
					])
				}
			>
				Add experience
			</button>
		</div>
	);
}
