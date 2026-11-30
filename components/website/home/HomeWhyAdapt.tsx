'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const HomeWhyAdapt = () => {
	const t = useTranslations('Home.whyAdapt');
	const shouldReduceMotion = useReducedMotion();

	const points = [
		{
			number: '01',
			key: 'model',
		},
		{
			number: '02',
			key: 'knowledge',
		},
		{
			number: '03',
			key: 'support',
		},
		{
			number: '04',
			key: 'growth',
		},
	];

	return (
		<section className='relative isolate overflow-hidden bg-primary py-20 sm:py-24 md:py-32'>
			{/* Decorative background */}
			<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: 360 }}
					transition={{
						duration: 100,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -right-48 -top-48 h-[35rem] w-[35rem] rounded-full border border-shell/[0.07]'
				/>

				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: -360 }}
					transition={{
						duration: 120,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -bottom-72 -left-48 h-[42rem] w-[42rem] rounded-full border border-shell/[0.07]'
				/>

				<div
					className='absolute inset-0 opacity-[0.035]'
					style={{
						backgroundImage:
							'linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)',
						backgroundSize: '65px 65px',
					}}
				/>
			</div>

			<Wrapper>
				{/* Section heading */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.8, ease }}
					className='mb-14 max-w-3xl sm:mb-20'
				>
					<motion.div
						initial={shouldReduceMotion ? false : { width: 0 }}
						whileInView={{ width: 48 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2, ease }}
						className='mb-7 h-px bg-shell/60'
					/>

					<h2 className='font-display text-3xl leading-[1.15] text-shell sm:text-4xl md:text-5xl'>
						{t('title')}
					</h2>

					<p className='mt-6 max-w-2xl text-sm leading-7 text-shell/65 sm:text-base sm:leading-8'>
						{t('description')}
					</p>
				</motion.div>

				{/* Feature cards */}
				<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5'>
					{points.map((point, index) => (
						<motion.article
							key={point.key}
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 40 }
							}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.8,
								delay: shouldReduceMotion ? 0 : index * 0.12,
								ease,
							}}
							className='group relative flex min-h-[300px] flex-col justify-between overflow-hidden border border-shell/20 bg-shell/[0.035] p-7 transition-all duration-700 hover:-translate-y-2 hover:border-shell/50 hover:bg-shell/[0.09] sm:min-h-[340px] sm:p-8 lg:p-7 xl:p-9'
						>
							{/* Oversized background number */}
							<span className='pointer-events-none absolute -right-2 -top-8 select-none font-display text-[150px] leading-none text-shell/[0.045] transition-all duration-700 group-hover:text-shell/[0.09]'>
								{point.number}
							</span>

							{/* Card top */}
							<div className='relative z-10 flex items-center justify-between'>
								<span className='text-xs tracking-[0.25em] text-shell/55'>
									{point.number}
								</span>

								<div className='h-2 w-2 rounded-full border border-shell/50 transition-all duration-500 group-hover:scale-125 group-hover:bg-shell' />
							</div>

							{/* Card content */}
							<div className='relative z-10 mt-16'>
								<div className='mb-5 h-px w-10 bg-shell/40 transition-all duration-700 group-hover:w-16 group-hover:bg-shell' />

								<h3 className='max-w-[240px] font-display text-2xl leading-tight text-shell sm:text-[26px]'>
									{t(`points.${point.key}.title`)}
								</h3>

								<p className='mt-4 text-sm leading-7 text-shell/60 transition-colors duration-500 group-hover:text-shell/80'>
									{t(`points.${point.key}.description`)}
								</p>
							</div>

							{/* Bottom accent */}
							<div className='absolute bottom-0 left-0 h-[2px] w-0 bg-shell transition-all duration-700 group-hover:w-full' />
						</motion.article>
					))}
				</div>

				{/* Closing statement */}
				<motion.p
					initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2, ease }}
					className='mt-12 max-w-2xl text-xs leading-6 tracking-wide text-shell/45 sm:mt-16 sm:text-sm'
				>
					{t('closing')}
				</motion.p>
			</Wrapper>
		</section>
	);
};

export default HomeWhyAdapt;
