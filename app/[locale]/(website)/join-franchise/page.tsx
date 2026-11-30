'use client';
import ApplyHero from '@/components/website/apply/ApplyHero';
import ApplyNextSteps from '@/components/website/apply/ApplyNextSteps';
import ApplyPreparation from '@/components/website/apply/ApplyPreparation';
import ApplyProjectForm from '@/components/website/apply/ApplyProjectForm';
import ApplyImportantNotice from '@/components/website/apply/ApplyImportantNotice';

const JoinFranchise = () => {
	async function handleApplicationSubmit(data: FormData) {
		const response = await fetch('/api/applications', {
			method: 'POST',
			body: data,
		});

		if (!response.ok) {
			throw new Error('Application submission failed');
		}
	}
	return (
		<div className=''>
			<ApplyHero />
			<ApplyPreparation />
			<ApplyProjectForm onSubmit={handleApplicationSubmit} />
			<ApplyNextSteps />
			<ApplyImportantNotice />
		</div>
	);
};

export default JoinFranchise;
