import Form from './Form.jsx';
// import { useState } from 'react';
import Input from './input.jsx';

function CVEditor(props) {
	return (
		<div className="cv-editor">
			<Form title={'Personal details'} saveData={props.saveData}>
				<Input
					title={'Full Name'}
					identifier={'name'}
					type={'text'}
					placeholder={'John Doe'}
					onchange={(e) => props.setFullName(e.target.value)}
					value={props.fullName}
				/>
				<Input
					title={'Email'}
					identifier={'email'}
					type={'email'}
					placeholder={'johndoe@gmail.com'}
					onchange={(e) => props.setEmail(e.target.value)}
					value={props.email}
				/>
				<Input
					title={'Phone Number'}
					identifier={'number'}
					type={'text'}
					placeholder={'111-55-777'}
					onchange={(e) => props.setNumber(e.target.value)}
					value={props.number}
				/>
				<Input
					title={'Address'}
					identifier={'address'}
					type={'text'}
					placeholder={'London, UK'}
					onchange={(e) => props.setAddress(e.target.value)}
					value={props.address}
				/>
				<Input
					title={'Summary'}
					identifier={'summary'}
					type={'text'}
					onchange={(e) => props.setSummary(e.target.value)}
					value={props.summary}
				/>
			</Form>

			<Form title={'Education'} saveData={props.saveData}>
				<Input
					title={'Institute'}
					identifier={'institute'}
					type={'text'}
					placeholder={'Enter school/university'}
					onchange={(e) => props.setSchool(e.target.value)}
					value={props.school}
				/>
				<Input
					title={'Degree'}
					identifier={'degree'}
					type={'text'}
					placeholder={'Enter degree/field of study'}
					onchange={(e) => props.setDegree(e.target.value)}
					value={props.degree}
				/>
				<Input
					title={'Start Date'}
					identifier={'educationStartDate'}
					type={'text'}
					placeholder={'Enter Start Date'}
					onchange={(e) => props.setEducationStartDate(e.target.value)}
					value={props.educationStartDate}
				/>
				<Input
					title={'End Date'}
					identifier={'educationEndDate'}
					type={'text'}
					placeholder={'Enter End Date'}
					onchange={(e) => props.setEducationEndDate(e.target.value)}
					value={props.educationEndDate}
				/>
			</Form>

			<Form title={'Experience'} saveData={props.saveData}>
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
		</div>
	);
}

export default CVEditor;
