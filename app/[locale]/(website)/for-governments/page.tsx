import GovernmentHero from '@/components/website/government/GovernmentHero';
import GovernmentGovernance from '@/components/website/government/GovernmentGovernance';
import GovernmentWhatWeBring from '@/components/website/government/GovernmentWhatWeBring';
import GovernmentAfricaReach from '@/components/website/government/GovernmentAfricaReach';
import GovernmentLocalBenefits from '@/components/website/government/GovernmentLocalBenefits';
import GovernmentPartnershipModels from '@/components/website/government/GovernmentPartnershipModels';
import Reachout from '@/components/website/legals/Reachout';

const ForGovernments = () => {
	return (
		<div className=''>
			<GovernmentHero />

			<GovernmentPartnershipModels />

			<GovernmentWhatWeBring />

			<GovernmentLocalBenefits />

			<GovernmentGovernance />

			<GovernmentAfricaReach />

			<Reachout
				title='Request a Government Briefing'
				text='Start a Conversation with Our Government Partnerships Team'
				position='left'
				background='linen'
			/>
		</div>
	);
};

export default ForGovernments;
