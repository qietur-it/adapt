'use client';

import { useTranslations } from 'next-intl';

import Wrapper from '@/components/website/Wrapper';
import UnderConstruction from '@/components/website/UnderConstruction';

const ForGovernments = () => {
	const t = useTranslations('Navigation');

	return (
		<div className=''>
			<section className='min-h-[20svh] flex items-end'>
				<Wrapper>
					<h1 className='font-display text-5xl text-mangrove'>
						{t('for-governments')}
					</h1>
				</Wrapper>
			</section>

			<UnderConstruction />
		</div>
	);
};

export default ForGovernments;
