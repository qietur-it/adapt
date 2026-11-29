'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const preparationItems = [
	'ownerDetails',
	'propertyInformation',
	'projectTimeline',
	'financialCapacity',
] as const;

const ApplyPreparation = () => {
	const t = useTranslations('Apply.preparation');
	const shouldReduceMotion = useReducedMotion() ?? false;

	return (
		<section className='relative overflow-hidden bg-shell py-24 sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24'>
					{/* Section introduction */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.35 }}
						transition={{ duration: 0.8, ease }}
						className='lg:sticky lg:top-32 lg:self-start'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-lg font-display text-4xl leading-[1.08] text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-md text-base leading-8 text-primary/70 sm:text-lg'>
							{t('description')}
						</p>
					</motion.div>

					{/* Preparation checklist */}
					<div className='relative'>
						<div className='absolute bottom-8 left-[19px] top-8 w-px bg-primary/15 sm:left-[23px]' />

						<div className='space-y-4'>
							{preparationItems.map((item, index) => (
								<motion.div
									key={item}
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, x: 28 }
									}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.25 }}
									transition={{
										duration: 0.7,
										delay: shouldReduceMotion
											? 0
											: index * 0.1,
										ease,
									}}
									className='group relative flex gap-5 rounded-2xl border border-primary/10 bg-linen/70 p-5 transition-colors duration-300 hover:border-primary/25 hover:bg-linen sm:gap-7 sm:p-7'
								>
									<div className='relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-shell transition-colors duration-300 group-hover:border-primary group-hover:bg-primary sm:h-12 sm:w-12'>
										<svg
											viewBox='0 0 24 24'
											fill='none'
											className='h-5 w-5 text-primary transition-colors duration-300 group-hover:text-shell'
											aria-hidden='true'
										>
											<path
												d='M6 12.5L10 16.5L18 8'
												stroke='currentColor'
												strokeWidth='1.7'
												strokeLinecap='round'
												strokeLinejoin='round'
											/>
										</svg>
									</div>

									<div className='min-w-0 flex-1 pt-1'>
										<h3 className='font-display text-xl text-primary sm:text-2xl'>
											{t(`items.${item}.title`)}
										</h3>

										<p className='mt-3 max-w-lg text-sm leading-7 text-primary/65 sm:text-base'>
											{t(`items.${item}.description`)}
										</p>
									</div>

									<span className='hidden self-center text-primary/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary/60 sm:block'>
										<svg
											viewBox='0 0 24 24'
											fill='none'
											className='h-5 w-5'
											aria-hidden='true'
										>
											<path
												d='M5 12H19M12 5L19 12L12 19'
												stroke='currentColor'
												strokeWidth='1.5'
												strokeLinecap='round'
												strokeLinejoin='round'
											/>
										</svg>
									</span>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</Wrapper>
		</section>
	);
}

export default ApplyPreparation;
