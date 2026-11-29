'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const AboutStandFor = () => {
	const t = useTranslations('About.standFor');
	const shouldReduceMotion = useReducedMotion();

	const values = [
		{
			number: '01',
			key: 'mission',
		},
		{
			number: '02',
			key: 'vision',
		},
	] as const;

	return (
		<section className='relative isolate overflow-hidden bg-shell py-20 sm:py-24 md:py-32'>
			{/* Animated background */}
			<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: 360 }}
					transition={{
						duration: 100,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -right-48 -top-48 h-[36rem] w-[36rem] rounded-full border border-primary/[0.07]'
				>
					<div className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-primary/20' />
				</motion.div>

				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: -360 }}
					transition={{
						duration: 120,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -bottom-72 -left-48 h-[44rem] w-[44rem] rounded-full border border-primary/[0.07]'
				>
					<div className='absolute right-1/4 top-0 h-2 w-2 rounded-full bg-primary/20' />
				</motion.div>

				<div
					className='absolute inset-0 opacity-[0.035]'
					style={{
						backgroundImage:
							'linear-gradient(#263B30 1px, transparent 1px), linear-gradient(90deg, #263B30 1px, transparent 1px)',
						backgroundSize: '65px 65px',
					}}
				/>

				<div className='absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.025] blur-[100px]' />
			</div>

			<Wrapper>
				{/* Heading */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.8, ease }}
					className='mx-auto mb-14 flex max-w-3xl flex-col items-center text-center sm:mb-20'
				>
					<motion.div
						initial={shouldReduceMotion ? false : { width: 0 }}
						whileInView={{ width: 48 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2, ease }}
						className='mb-7 h-px bg-primary/60'
					/>

					<h2 className='font-display text-3xl leading-[1.15] text-primary sm:text-4xl md:text-5xl'>
						{t('title')}
					</h2>

					<p className='mt-6 max-w-2xl text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
						{t('description')}
					</p>
				</motion.div>

				{/* Mission and vision cards */}
				<div className='grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7'>
					{values.map((value, index) => (
						<motion.article
							key={value.key}
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 40 }
							}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.8,
								delay: shouldReduceMotion ? 0 : index * 0.15,
								ease,
							}}
							className='group relative flex min-h-[340px] flex-col justify-between overflow-hidden border border-primary/15 bg-primary/[0.035] p-7 transition-all duration-700 hover:border-primary/30 hover:bg-primary/[0.065] sm:min-h-[390px] sm:p-10 md:p-12'
						>
							{/* Oversized background letter */}
							<span className='pointer-events-none absolute -right-2 -top-16 select-none font-display text-[260px] leading-none text-primary/[0.035] transition-all duration-700 group-hover:text-primary/[0.07]'>
								{value.key === 'mission' ? 'M' : 'V'}
							</span>

							{/* Card header */}
							<div className='relative z-10 flex items-center justify-between'>
								<span className='text-xs tracking-[0.25em] text-primary/50'>
									{value.number}
								</span>

								<span className='h-2 w-2 rounded-full border border-primary/40 transition-all duration-500 group-hover:scale-125 group-hover:bg-primary' />
							</div>

							{/* Card content */}
							<div className='relative z-10 mt-16 max-w-lg'>
								<div className='mb-6 h-px w-12 bg-primary/40 transition-all duration-700 group-hover:w-20 group-hover:bg-primary' />

								<h3 className='font-display text-2xl text-primary sm:text-3xl'>
									{t(`${value.key}.title`)}
								</h3>

								<p className='mt-5 text-sm leading-8 text-primary/70 sm:text-base'>
									{t(`${value.key}.description`)}
								</p>
							</div>

							{/* Bottom accent */}
							<div className='absolute bottom-0 left-0 h-[2px] w-0 bg-primary/70 transition-all duration-700 group-hover:w-full' />
						</motion.article>
					))}
				</div>
			</Wrapper>
		</section>
	);
};

export default AboutStandFor;
