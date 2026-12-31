import Form from './Form';
import Input from './input';

export default function AddExperience(props) {
	function saveCompanies(id, key, value) {
		if (!id) {
			console.log('here in condition');
			props.setCompanies([
				...props.companies,
				{
					id: crypto.randomUUID(),
					positionTitle: '',
					jobStartDate: '',
					jobEndDate: '',
				},
			]);

			return;
		}
		let newCompanies = props.companies.map((comp) => {
			if (comp.id === id) {
				return {
					...comp,
					[key]: value,
				};
			} else {
				return comp;
			}
		});

		props.setCompanies(newCompanies);
	}
	return (
		<div>
			{props.companies.map((comp) => {
				return (
					<Form
						title={'Experience'}
						saveDisplayData={() =>
							props.setDisplayData({
								...props.displayData,
								companies: [...props.companies],
							})
						}
						key={comp.id}
					>
						<Input
							title={'Company Name'}
							identifier={'company'}
							type={'text'}
							placeholder={'Enter Company Name'}
							onchange={(e) =>
								saveCompanies(comp.id, 'companyName', e.target.value)
							}
							value={comp.companyName}
						/>
						<Input
							title={'Position Title'}
							identifier={'positionTitle'}
							type={'email'}
							placeholder={'Enter position  title'}
							onchange={(e) =>
								saveCompanies(comp.id, 'positionTitle', e.target.value)
							}
							value={comp.positionTitle}
						/>
						<Input
							title={' Start Date'}
							identifier={'jobStartDate'}
							type={'text'}
							placeholder={'Enter start date'}
							onchange={(e) =>
								saveCompanies(comp.id, 'jobStartDate', e.target.value)
							}
							value={comp.jobStartDate}
						/>
						<Input
							title={'End Date'}
							identifier={'jobEndDate'}
							type={'text'}
							placeholder={'Enter end date'}
							onchange={(e) =>
								saveCompanies(comp.id, 'jobEndDate', e.target.value)
							}
							value={comp.jobEndDate}
						/>
					</Form>
				);
			})}

			<button onClick={() => saveCompanies(null, null, null)}>
				Add experience
			</button>
		</div>
	);
}
