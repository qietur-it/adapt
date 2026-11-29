import Reachout from '@/components/website/legals/Reachout';
import LeadershipHero from '@/components/website/leadership/LeadershipHero';
import LeadershipProfiles from '@/components/website/leadership/LeadershipProfiles';

const LeadershipTeam = () => {
	return (
		<div className=''>
			<LeadershipHero />
			<LeadershipProfiles />
			<Reachout
				title='Get in Touch'
				// text='Start a Conversation with Our Government Partnerships Team'
				position='left'
				background='linen'
			/>
		</div>
	);
};

export default LeadershipTeam;
