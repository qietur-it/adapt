import FranchiseMarketing from '@/components/website/support/FranchiseMarketing';
import FranchiseSupportCTA from '@/components/website/support/FranchiseSupportCTA';
import FranchiseOperations from '@/components/website/support/FranchiseOperations';
import FranchiseSupportHero from '@/components/website/support/FranchiseSupportHero';
import FranchiseBeforeOpening from '@/components/website/support/FranchiseBeforeOpening';
import FranchiseBrandStandards from '@/components/website/support/FranchiseBrandStandards';
import FranchiseQualityAssurance from '@/components/website/support/FranchiseQualityAssurance';

const FranchiseSupport = () => {
	return (
		<div className=''>
			<FranchiseSupportHero />
			<FranchiseBeforeOpening />
			<FranchiseBrandStandards />
			<FranchiseOperations />
			<FranchiseMarketing />
			<FranchiseQualityAssurance />
			<FranchiseSupportCTA />
		</div>
	);
};

export default FranchiseSupport;
