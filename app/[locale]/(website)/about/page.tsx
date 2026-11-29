'use client';

import Reachout from '@/components/website/legals/Reachout';
import AboutHero from '@/components/website/about/AboutHero';
import AboutStandFor from '@/components/website/about/AboutStandFor';
import AboutMeetTeam from '@/components/website/about/AboutMeetTeam';
import AboutHowWeWork from '@/components/website/about/AboutHowWeWork';
import AboutReconnect from '@/components/website/about/AboutReconnect';
// import AboutAmenities from '@/components/website/about/AboutAmenities';

const About = () => {
	return (
		<div className=''>
			<AboutHero />

			<AboutReconnect />

			<AboutStandFor />

			<AboutHowWeWork />

			<AboutMeetTeam />

			{/* <AboutAmenities /> */}

			<Reachout title='Work With Us' position='left' />
		</div>
	);
};

export default About;
