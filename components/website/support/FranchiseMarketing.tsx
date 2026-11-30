'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const channels = [
	{ x: 60, y: 38 },
	{ x: 300, y: 38 },
	{ x: 60, y: 202 },
	{ x: 300, y: 202 },
];

const FranchiseMarketing = () => {
	const t = useTranslations('FranchiseSupport.marketing');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='overflow-hidden bg-linen py-24 sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='order-2 lg:order-1'
					>
						<div className='relative mx-auto aspect-[1.2/1] w-full max-w-xl'>
							<div className='absolute inset-0 rounded-full border border-primary/10' />
							<div className='absolute inset-[12%] rounded-full border border-dashed border-primary/15' />
							<div className='absolute inset-[25%] rounded-full border border-primary/10' />

							<svg
								viewBox='0 0 360 240'
								className='absolute inset-0 h-full w-full'
								fill='none'
								aria-hidden='true'
							>
								<motion.path
									d='M60 38L180 120L300 38M60 202L180 120L300 202M60 38L60 202M300 38L300 202'
									stroke='currentColor'
									strokeWidth='1'
									strokeOpacity='0.35'
									strokeDasharray='5 6'
									initial={{ pathLength: 0 }}
									whileInView={{ pathLength: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 1.6, ease }}
								/>
								<motion.path
									d='M60 38L180 120L300 38M60 202L180 120L300 202'
									stroke='currentColor'
									strokeWidth='1.5'
									strokeOpacity='0.6'
									initial={{ pathLength: 0 }}
									whileInView={{ pathLength: 1 }}
									viewport={{ once: true }}
									transition={{
										duration: 1.8,
										delay: 0.3,
										ease,
									}}
								/>
							</svg>

							{channels.map((channel, index) => (
								<motion.div
									key={index}
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, scale: 0.7 }
									}
									whileInView={{ opacity: 1, scale: 1 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.65,
										delay: shouldReduceMotion
											? 0
											: 0.25 + index * 0.12,
										ease,
									}}
									className='absolute z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/25 bg-linen shadow-[0_8px_30px_rgba(30,40,30,0.06)] sm:h-16 sm:w-16'
									style={{
										left: `${(channel.x / 360) * 100}%`,
										top: `${(channel.y / 240) * 100}%`,
									}}
								>
									<span className='h-3 w-3 rounded-full bg-primary/65' />
								</motion.div>
							))}

							<motion.div
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, scale: 0.8 }
								}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 0.9, delay: 0.4, ease }}
								className='absolute left-1/2 top-1/2 z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-primary/35 bg-primary text-shell shadow-[0_15px_45px_rgba(30,40,30,0.15)] sm:h-40 sm:w-40'
							>
								<span className='font-display text-2xl sm:text-3xl'>
									Adapt
								</span>
								<span className='mt-2 h-px w-8 bg-shell/50' />
							</motion.div>

							<motion.div
								animate={
									shouldReduceMotion
										? undefined
										: {
												scale: [1, 1.15, 1],
												opacity: [0.3, 0.8, 0.3],
											}
								}
								transition={{
									duration: 3,
									repeat: Infinity,
									ease: 'easeInOut',
								}}
								className='absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 sm:h-60 sm:w-60'
							/>
						</div>
					</motion.div>

					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='order-1 lg:order-2'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-xl font-display text-4xl leading-[1.12] text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg'>
							{t('description')}
						</p>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseMarketing;
