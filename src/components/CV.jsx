import Form from './Form.jsx';
// import { useState } from 'react';
import Input from './input.jsx';
import AddExperience from './AddExperience.jsx';

function CVEditor(props) {
	return (
		<div className="cv-editor">
			<Form
				title={'Personal details'}
				saveDisplayData={() =>
					props.setDisplayData({
						...props.displayData,
						personalDetails: {
							...props.personalDetails,
						},
					})
				}
			>
				<Input
					title={'Full Name'}
					identifier={'name'}
					type={'text'}
					placeholder={'John Doe'}
					onchange={(e) =>
						props.setPersonalDetails({
							...props.personalDetails,
							fullName: e.target.value,
						})
					}
					value={props.personalDetails.fullName}
				/>
				<Input
					title={'Email'}
					identifier={'email'}
					type={'email'}
					placeholder={'johndoe@gmail.com'}
					onchange={(e) =>
						props.setPersonalDetails({
							...props.personalDetails,
							email: e.target.value,
						})
					}
					value={props.personalDetails.email}
				/>
				<Input
					title={'Phone Number'}
					identifier={'number'}
					type={'text'}
					placeholder={'111-55-777'}
					onchange={(e) =>
						props.setPersonalDetails({
							...props.personalDetails,
							phoneNumber: e.target.value,
						})
					}
					value={props.personalDetails.phoneNumber}
				/>
				<Input
					title={'Address'}
					identifier={'address'}
					type={'text'}
					placeholder={'London, UK'}
					onchange={(e) =>
						props.setPersonalDetails({
							...props.personalDetails,
							address: e.target.value,
						})
					}
					value={props.personalDetails.address}
				/>
				<Input
					title={'Summary'}
					identifier={'summary'}
					type={'text'}
					onchange={(e) =>
						props.setPersonalDetails({
							...props.personalDetails,
							summary: e.target.value,
						})
					}
					value={props.personalDetails.summary}
				/>
			</Form>

			<Form
				title={'Education'}
				saveDisplayData={() =>
					props.setDisplayData({
						...props.displayData,
						education: {
							...props.education,
						},
					})
				}
			>
				<Input
					title={'Institute'}
					identifier={'institute'}
					type={'text'}
					placeholder={'Enter school/university'}
					onchange={(e) =>
						props.setEducation({
							...props.education,
							school: e.target.value,
						})
					}
					value={props.education.school}
				/>
				<Input
					title={'Degree'}
					identifier={'degree'}
					type={'text'}
					placeholder={'Enter degree/field of study'}
					onchange={(e) =>
						props.setEducation({
							...props.education,
							degree: e.target.value,
						})
					}
					value={props.education.degree}
				/>
				<Input
					title={'Start Date'}
					identifier={'educationStartDate'}
					type={'text'}
					placeholder={'Enter Start Date'}
					onchange={(e) =>
						props.setEducation({
							...props.education,
							educationStartDate: e.target.value,
						})
					}
					value={props.education.educationStartDate}
				/>
				<Input
					title={'End Date'}
					identifier={'educationEndDate'}
					type={'text'}
					placeholder={'Enter End Date'}
					onchange={(e) =>
						props.setEducation({
							...props.education,
							educationEndDate: e.target.value,
						})
					}
					value={props.education.educationEndDate}
				/>
			</Form>
			<AddExperience
				companies={props.companies}
				setCompanies={props.setCompanies}
				displayData={props.displayData}
				setDisplayData={props.setDisplayData}
			/>
		</div>
	);
}

export default CVEditor;
