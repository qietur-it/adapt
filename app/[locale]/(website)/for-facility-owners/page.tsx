import HotelOwnersHero from '@/components/website/hotel-owner/HotelOwnersHero';
import HotelOwnersBenefits from '@/components/website/hotel-owner/HotelOwnersBenefits';
import HotelOwnersConversion from '@/components/website/hotel-owner/HotelOwnersConversion';
import HotelOwnersRequirements from '@/components/website/hotel-owner/HotelOwnersRequirements';
import HotelOwnersJoiningProcess from '@/components/website/hotel-owner/HotelOwnersJoiningProcess';
import HotelOwnersNewDevelopment from '@/components/website/hotel-owner/HotelOwnersNewDevelopment';

const ForFacilityOwners = () => {
	return (
		<div className=''>
			<HotelOwnersHero />

			<HotelOwnersBenefits />

			<HotelOwnersConversion />

			<HotelOwnersNewDevelopment />

			<HotelOwnersRequirements />

			<HotelOwnersJoiningProcess />
		</div>
	);
};

export default ForFacilityOwners;
