import SustainabilityHero from '@/components/website/sustainability/SustainabilityHero';
import SustainabilityJobs from '@/components/website/sustainability/SustainabilityJobs';
import SustainabilityEnvironment from '@/components/website/sustainability/SustainabilityEnvironment';
import SustainabilityCommunities from '@/components/website/sustainability/SustainabilityCommunities';
import SustainabilityLocalSourcing from '@/components/website/sustainability/SustainabilityLocalSourcing';
import SustainabilityProgress from '@/components/website/sustainability/SustainabilityProgress';

const Impact = () => {
	return (
		<div className=''>
			<SustainabilityHero />
			<SustainabilityJobs />
			<SustainabilityLocalSourcing />
			<SustainabilityEnvironment />
			<SustainabilityCommunities />
			<SustainabilityProgress />
		</div>
	);
};

export default Impact;
