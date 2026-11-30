'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const FranchiseThreeWays = () => {
	const t = useTranslations('Franchise.threeWays');
	const shouldReduceMotion = useReducedMotion();

	const ways = [
		{
			number: '01',
			key: 'newBuild',
			symbol: 'N',
		},
		{
			number: '02',
			key: 'conversion',
			symbol: 'C',
		},
		{
			number: '03',
			key: 'government',
			symbol: 'G',
		},
	] as const;

	const reveal = {
		hidden: { opacity: 0, y: 35 },
		visible: { opacity: 1, y: 0 },
	};

	return (
		<section className='relative overflow-hidden bg-linen py-20 sm:py-24 lg:py-32'>
			{/* Decorative background */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full border border-primary/10'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-24 top-26 h-[290px] w-[290px] rounded-full border border-primary/10'
			/>

			<Wrapper className='relative z-10'>
				{/* Section heading */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
					className='mb-12 max-w-2xl sm:mb-16 lg:mb-20'
				>
					<motion.div
						initial={shouldReduceMotion ? false : { width: 0 }}
						whileInView={{ width: 48 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className='mb-6 h-[2px] bg-primary'
					/>

					<h2 className='font-display text-4xl leading-[1.08] text-primary sm:text-5xl lg:text-6xl'>
						{t('title')}
					</h2>

					<p className='mt-5 max-w-xl text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
						{t('description')}
					</p>
				</motion.div>

				{/* Three pathways */}
				<div className='grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5'>
					{ways.map((way, index) => (
						<motion.article
							key={way.key}
							variants={reveal}
							initial={shouldReduceMotion ? false : 'hidden'}
							whileInView='visible'
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.75,
								delay: shouldReduceMotion ? 0 : index * 0.15,
								ease: [0.22, 1, 0.36, 1],
							}}
							whileHover={
								shouldReduceMotion ? undefined : { y: -8 }
							}
							className='group relative flex min-h-[340px] flex-col overflow-hidden border border-primary/15 bg-shell p-7 transition-colors duration-500 hover:border-primary/40 sm:min-h-[380px] sm:p-9 lg:p-8 xl:p-10'
						>
							{/* Decorative oversized letter */}
							<span
								aria-hidden='true'
								className='pointer-events-none absolute -right-2 -top-10 font-display text-[190px] leading-none text-primary/[0.035] transition-all duration-700 group-hover:rotate-6 group-hover:scale-110 group-hover:text-primary/[0.07]'
							>
								{way.symbol}
							</span>

							<div className='relative z-10 flex items-center justify-between'>
								<span className='font-display text-4xl text-primary/30'>
									{way.number}
								</span>

								<span className='flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-shell'>
									<svg
										viewBox='0 0 24 24'
										fill='none'
										className='h-4 w-4 transition-transform duration-500 group-hover:rotate-45'
										aria-hidden='true'
									>
										<path
											d='M5 12h14M12 5l7 7-7 7'
											stroke='currentColor'
											strokeWidth='1.5'
											strokeLinecap='round'
											strokeLinejoin='round'
										/>
									</svg>
								</span>
							</div>

							<div className='relative z-10 mt-auto pt-20'>
								<div className='mb-5 h-px w-10 bg-primary/40 transition-all duration-500 group-hover:w-20' />

								<h3 className='font-display text-2xl leading-tight text-primary sm:text-3xl'>
									{t(`${way.key}.title`)}
								</h3>

								<p className='mt-4 max-w-sm text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
									{t(`${way.key}.description`)}
								</p>
							</div>

							{/* Bottom accent */}
							<div className='absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-700 group-hover:w-full' />
						</motion.article>
					))}
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseThreeWays;
