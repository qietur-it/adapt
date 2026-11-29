'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const FranchiseSupportHero = () => {
	const t = useTranslations('FranchiseSupport.hero');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='relative overflow-hidden bg-linen pt-28 sm:pt-32 lg:pt-36'>
			<Wrapper>
				<div className='relative grid min-h-[440px] items-center gap-14 pb-20 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:pb-24'>
					{/* Editorial introduction */}
					<motion.div
						initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, ease }}
						className='relative z-10 max-w-2xl'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h1 className='font-display text-5xl leading-[1.04] tracking-tight text-primary sm:text-6xl lg:text-7xl xl:text-[5.5rem]'>
							{t('title')}
						</h1>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/65 sm:text-lg sm:leading-9'>
							{t('description')}
						</p>
					</motion.div>

					{/* Support journey visual */}
					<motion.div
						initial={{
							opacity: 0,
							scale: shouldReduceMotion ? 1 : 0.9,
						}}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 1.1, delay: 0.15, ease }}
						className='relative mx-auto aspect-square w-full max-w-[470px]'
					>
						{/* Large background circle */}
						<div className='absolute inset-[8%] rounded-full bg-[#e8e1d5]' />

						{/* Rotating orbit */}
						<motion.div
							animate={
								shouldReduceMotion ? undefined : { rotate: 360 }
							}
							transition={{
								duration: 55,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-0 rounded-full border border-primary/15'
						>
							<span className='absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-primary/60' />
						</motion.div>

						<div className='absolute inset-[17%] rounded-full border border-primary/15' />

						{/* Central support emblem */}
						<div className='absolute inset-[26%] flex items-center justify-center rounded-full border border-primary/20 bg-shell'>
							<svg
								viewBox='0 0 200 200'
								className='h-[72%] w-[72%]'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
								aria-hidden='true'
							>
								<motion.path
									d='M35 145V75L100 35L165 75V145H35Z'
									stroke='#68765F'
									strokeWidth='2'
									strokeLinejoin='round'
									initial={{ pathLength: 0 }}
									animate={{ pathLength: 1 }}
									transition={{
										duration: 1.5,
										delay: 0.5,
										ease,
									}}
								/>

								<motion.path
									d='M60 145V95H140V145'
									stroke='#68765F'
									strokeWidth='2'
									initial={{ pathLength: 0 }}
									animate={{ pathLength: 1 }}
									transition={{
										duration: 1.2,
										delay: 1,
										ease,
									}}
								/>

								<motion.path
									d='M85 145V115C85 106 92 99 100 99C108 99 115 106 115 115V145'
									stroke='#68765F'
									strokeWidth='2'
									initial={{ pathLength: 0 }}
									animate={{ pathLength: 1 }}
									transition={{
										duration: 1,
										delay: 1.3,
										ease,
									}}
								/>

								<path
									d='M25 155H175'
									stroke='#8E927B'
									strokeWidth='2'
								/>

								<circle cx='100' cy='70' r='9' fill='#C8BDAA' />
							</svg>
						</div>

						{/* Four floating support points */}
						{[
							{ position: 'left-[5%] top-[28%]', delay: 0 },
							{ position: 'right-[4%] top-[30%]', delay: 0.15 },
							{ position: 'left-[12%] bottom-[15%]', delay: 0.3 },
							{
								position: 'right-[12%] bottom-[13%]',
								delay: 0.45,
							},
						].map((point, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, scale: 0.5 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{
									duration: 0.7,
									delay: 0.7 + point.delay,
									ease,
								}}
								className={`absolute ${point.position} flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-linen shadow-sm sm:h-14 sm:w-14`}
							>
								<span className='h-2 w-2 rounded-full bg-primary/60' />
							</motion.div>
						))}

						{/* Subtle guide lines */}
						<div className='absolute left-0 top-1/2 h-px w-[15%] bg-primary/20' />
						<div className='absolute right-0 top-1/2 h-px w-[15%] bg-primary/20' />
						<div className='absolute bottom-0 left-1/2 h-[13%] w-px bg-primary/20' />
					</motion.div>
				</div>
			</Wrapper>

			<div className='h-px w-full bg-primary/10' />
		</section>
	);
};

export default FranchiseSupportHero;
