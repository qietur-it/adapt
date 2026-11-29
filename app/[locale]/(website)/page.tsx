import Hero from '@/components/website/home/Hero';
// import About from '@/components/website/home/HeroAbout';
// import HeroRooms from '@/components/website/home/HeroRooms';
import HeroMoonshot from '@/components/website/home/HeroMoonshot';
import HomeWhyAdapt from '@/components/website/home/HomeWhyAdapt';
import HomeAtGlance from '@/components/website/home/HomeAtGlance';
import HomePartnerships from '@/components/website/home/HomePartnerships';

export default function Home() {
	return (
		<div className='overflow-hidden'>
			<Hero />

			<HomePartnerships />

			<HomeWhyAdapt />

            <HomeAtGlance />

			{/* <HeroRooms /> */}

			{/* <About /> */}

			<HeroMoonshot />
		</div>
	);
}
