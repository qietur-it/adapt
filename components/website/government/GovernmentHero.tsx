'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const GovernmentHero = () => {
	const t = useTranslations('Government.hero');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='relative isolate flex min-h-[35svh] flex-col justify-end overflow-hidden bg-shell py-12 sm:min-h-[40svh] sm:py-16 lg:py-20'>
			{/* Architectural grid */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 opacity-[0.045]'
				style={{
					backgroundImage:
						'linear-gradient(to right, #173d32 1px, transparent 1px), linear-gradient(to bottom, #173d32 1px, transparent 1px)',
					backgroundSize: '65px 65px',
				}}
			/>

			{/* Large destination rings */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-32 -top-64 h-[580px] w-[580px] sm:-right-20 sm:-top-72 sm:h-[700px] sm:w-[700px]'
			>
				<motion.div
					animate={shouldReduceMotion ? undefined : { rotate: 360 }}
					transition={{
						duration: 90,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute inset-0 rounded-full border border-primary/[0.10]'
				>
					<span className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40' />
					<span className='absolute bottom-[16%] left-[12%] h-1.5 w-1.5 rounded-full bg-primary/30' />
				</motion.div>

				<motion.div
					animate={shouldReduceMotion ? undefined : { rotate: -360 }}
					transition={{
						duration: 65,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute inset-[12%] rounded-full border border-dashed border-primary/[0.13]'
				>
					<span className='absolute right-[12%] top-[18%] h-2.5 w-2.5 rounded-full border border-primary/40 bg-linen' />
				</motion.div>

				<div className='absolute inset-[25%] rounded-full border border-primary/[0.10]' />
				<div className='absolute inset-[38%] rounded-full border border-primary/[0.08]' />

				{/* Center point */}
				<motion.div
					animate={
						shouldReduceMotion
							? undefined
							: { scale: [1, 1.12, 1], opacity: [0.5, 1, 0.5] }
					}
					transition={{
						duration: 4,
						repeat: Infinity,
						ease: 'easeInOut',
					}}
					className='absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/50'
				/>
			</div>

			{/* Abstract route line */}
			<svg
				aria-hidden='true'
				viewBox='0 0 600 250'
				fill='none'
				className='pointer-events-none absolute bottom-0 right-0 hidden h-[230px] w-[52%] max-w-[650px] text-primary/[0.18] lg:block'
				preserveAspectRatio='none'
			>
				<motion.path
					d='M0 210 C90 210 75 110 180 135 S300 210 365 105 S475 15 600 35'
					stroke='currentColor'
					strokeWidth='1'
					strokeDasharray='5 8'
					initial={{ pathLength: 0, opacity: 0 }}
					animate={{ pathLength: 1, opacity: 1 }}
					transition={{
						duration: shouldReduceMotion ? 0 : 2.5,
						ease,
						delay: 0.5,
					}}
				/>
				<circle cx='180' cy='135' r='4' fill='currentColor' />
				<circle cx='365' cy='105' r='4' fill='currentColor' />
				<circle cx='600' cy='35' r='4' fill='currentColor' />
			</svg>

			{/* Decorative destination label */}
			<motion.div
				initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ duration: 1, delay: 0.5, ease }}
				className='pointer-events-none absolute right-[8%] top-[24%] hidden items-center gap-3 lg:flex'
			>
				<span className='h-px w-8 bg-primary/30' />
				<span className='text-[9px] uppercase tracking-[0.25em] text-primary/45'>
					Destinations · Development · Impact
				</span>
			</motion.div>

			{/* Hero content */}
			<Wrapper className='relative z-10 w-full'>
				<motion.div
					initial='hidden'
					animate='visible'
					className='flex flex-col justify-center px-5 pt-8 sm:px-9 sm:pt-10 lg:pt-10 xl:pt-14'
				>
					{/* Decorative line */}
					<motion.span
						variants={{
							hidden: { opacity: 0, scaleX: 0 },
							visible: {
								opacity: 1,
								scaleX: 1,
								transition: {
									duration: shouldReduceMotion ? 0 : 0.8,
									ease,
								},
							},
						}}
						className='mb-6 h-px w-12 origin-left bg-primary/50'
					/>

					{/* Heading */}
					<motion.h1
						variants={{
							hidden: {
								opacity: 0,
								y: shouldReduceMotion ? 0 : 25,
							},
							visible: {
								opacity: 1,
								y: 0,
								transition: {
									duration: shouldReduceMotion ? 0 : 0.9,
									delay: shouldReduceMotion ? 0 : 0.1,
									ease,
								},
							},
						}}
						className='max-w-4xl font-display text-3xl leading-tight text-primary sm:text-4xl md:text-5xl lg:text-5xl'
					>
						{t('title')}
					</motion.h1>

					{/* Description */}
					<motion.p
						variants={{
							hidden: {
								opacity: 0,
								y: shouldReduceMotion ? 0 : 20,
							},
							visible: {
								opacity: 1,
								y: 0,
								transition: {
									duration: shouldReduceMotion ? 0 : 0.9,
									delay: shouldReduceMotion ? 0 : 0.25,
									ease,
								},
							},
						}}
						className='mt-5 max-w-xl text-sm leading-7 text-primary/70 sm:text-base sm:leading-8'
					>
						{t('description')}
					</motion.p>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default GovernmentHero;
