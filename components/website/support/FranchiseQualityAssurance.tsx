'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const checkpoints = [
	{ x: 50, y: 12 },
	{ x: 88, y: 50 },
	{ x: 50, y: 88 },
	{ x: 12, y: 50 },
];

const FranchiseQualityAssurance = () => {
	const t = useTranslations('FranchiseSupport.qualityAssurance');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='overflow-hidden bg-shell py-24 text-primary sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-24'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-xl font-display text-4xl leading-[1.12] sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg'>
							{t('description')}
						</p>
					</motion.div>

					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, scale: 0.92 }
						}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1, ease }}
						className='relative mx-auto aspect-square w-full max-w-[460px]'
					>
						{/* Outer inspection boundary */}
						<motion.div
							initial={{ opacity: 0, scale: 0.8 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 1.2, ease }}
							className='absolute inset-[4%] rounded-full border border-primary/20'
						/>

						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { rotate: -360 }
							}
							transition={{
								duration: 50,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-[13%] rounded-full border border-dashed border-primary/25'
						/>

						<div className='absolute inset-[25%] rounded-full border border-primary/20' />

						{/* Connecting inspection paths */}
						<svg
							viewBox='0 0 100 100'
							className='absolute inset-0 h-full w-full'
							fill='none'
							aria-hidden='true'
						>
							<motion.path
								d='M50 12V50L88 50M50 50L50 88M50 50L12 50'
								stroke='currentColor'
								strokeWidth='0.35'
								strokeOpacity='0.5'
								strokeDasharray='2 2'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.6, ease }}
							/>
							<motion.circle
								cx='50'
								cy='50'
								r='31'
								stroke='currentColor'
								strokeWidth='0.3'
								strokeOpacity='0.25'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.5, delay: 0.3, ease }}
							/>
						</svg>

						{/* Central quality mark */}
						<div className='absolute left-1/2 top-1/2 z-10 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-shell shadow-xl'>
							<motion.svg
								viewBox='0 0 80 80'
								className='h-1/2 w-1/2'
								fill='none'
								aria-hidden='true'
							>
								<motion.path
									d='M19 41L33 54L62 25'
									stroke='currentColor'
									strokeWidth='3'
									strokeLinecap='round'
									strokeLinejoin='round'
									initial={{ pathLength: 0 }}
									whileInView={{ pathLength: 1 }}
									viewport={{ once: true }}
									transition={{
										duration: 1,
										delay: 0.5,
										ease,
									}}
								/>
							</motion.svg>
						</div>

						{/* Inspection checkpoints */}
						{checkpoints.map((point, index) => (
							<motion.div
								key={index}
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, scale: 0.5 }
								}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.55,
									delay: shouldReduceMotion
										? 0
										: 0.3 + index * 0.15,
									ease,
								}}
								className='absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/35 bg-shell sm:h-11 sm:w-11'
								style={{
									left: `${point.x}%`,
									top: `${point.y}%`,
								}}
							>
								<motion.span
									animate={
										shouldReduceMotion
											? undefined
											: { scale: [1, 1.35, 1] }
									}
									transition={{
										duration: 3,
										delay: index * 0.45,
										repeat: Infinity,
										ease: 'easeInOut',
									}}
									className='h-2 w-2 rounded-full bg-primary'
								/>
							</motion.div>
						))}

						{/* Corner alignment details */}
						<span className='absolute left-0 top-1/2 h-px w-5 bg-primary/30' />
						<span className='absolute right-0 top-1/2 h-px w-5 bg-primary/30' />
						<span className='absolute left-1/2 top-0 h-5 w-px bg-primary/30' />
						<span className='absolute bottom-0 left-1/2 h-5 w-px bg-primary/30' />
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseQualityAssurance;
