'use client';

import { useTranslations } from 'next-intl';

import Highlight from '@/components/website/legals/Highlight';
import UnderConstruction from '@/components/website/UnderConstruction';

const CookiePolicy = () => {
	const cookie = useTranslations('CookiePolicy');

	return (
		<div className=''>
			<Highlight
				title={cookie('page-title')}
				image={"url('/wide_image_2.png')"}
				position='right'
			/>

			<UnderConstruction />
		</div>
	);
};

export default CookiePolicy;
