import Reachout from '@/components/website/legals/Reachout';
import OurResortsHero from '@/components/website/our-resorts/OurResortsHero';
import OurResortsShowcase from '@/components/website/our-resorts/OurResortsShowcase';
import OurResortsStandards from '@/components/website/our-resorts/OurResortsStandards';

const Accommodation = () => {
	return (
		<div className=''>
			<OurResortsHero />

			<OurResortsShowcase />

			<OurResortsStandards />

			<Reachout
				title='Looking to Book a Stay?'
				text='This website is for franchise and investment partners. To book a stay, please reach out to us:'
				// position='left'
				// background='linen'
			/>
		</div>
	);
};

export default Accommodation;
