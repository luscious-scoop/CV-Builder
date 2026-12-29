import Form from './Form';
import Input from './input';

export default function AddExperience(props) {
	return (
		<div>
			{props.companies.map((comp) => {
				return (
					<Form title={'Experience'} saveData={props.saveData} key={comp.id}>
						<Input
							title={'Company Name'}
							identifier={'company'}
							type={'text'}
							placeholder={'Enter Company Name'}
							onchange={(e) =>
								props.setCompanies(comp.id, 'companyName', e.target.value)
							}
							value={comp.companyName}
						/>
						<Input
							title={'Position Title'}
							identifier={'positionTitle'}
							type={'email'}
							placeholder={'Enter position  title'}
							onchange={(e) =>
								props.setCompanies(comp.id, 'positionTitle', e.target.value)
							}
							value={comp.positionTitle}
						/>
						<Input
							title={' Start Date'}
							identifier={'jobStartDate'}
							type={'text'}
							placeholder={'Enter start date'}
							onchange={(e) =>
								props.setCompanies(comp.id, 'jobStartDate', e.target.value)
							}
							value={comp.jobStartDate}
						/>
						<Input
							title={'End Date'}
							identifier={'jobEndDate'}
							type={'text'}
							placeholder={'Enter end date'}
							onchange={(e) =>
								props.setCompanies(comp.id, 'jobEndDate', e.target.value)
							}
							value={comp.jobEndDate}
						/>
					</Form>
				);
			})}

			<button onClick={() => props.setCompanies(null, null, null)}>
				Add experience
			</button>
		</div>
	);
}
