import Reachout from '@/components/website/legals/Reachout';
import FranchiseHero from '@/components/website/adapt-franchise/FranchiseHero';
import FranchiseIntro from '@/components/website/adapt-franchise/FranchiseIntro';
// import FranchiseMeals from '@/components/website/adapt-franchise/FranchiseMeals';
import FranchiseProcess from '@/components/website/adapt-franchise/FranchiseProcess';
import FranchiseMoonshot from '@/components/website/adapt-franchise/FranchiseMoonshot';
import FranchiseThreeWays from '@/components/website/adapt-franchise/FranchiseThreeWays';
import FranchiseRightForYou from '@/components/website/adapt-franchise/FranchiseRightForYou';

const Franchise = () => {
	return (
		<div className=''>
			<FranchiseHero />
			<FranchiseIntro />
			<FranchiseThreeWays />
			<FranchiseRightForYou />

			<FranchiseProcess />
			{/* <FranchiseMeals /> */}
			<FranchiseMoonshot />
			<Reachout title='Take the First Step' />
		</div>
	);
};

export default Franchise;
