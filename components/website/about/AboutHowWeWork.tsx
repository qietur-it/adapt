'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const AboutHowWeWork = () => {
	const t = useTranslations('About.howWeWork');
	const shouldReduceMotion = useReducedMotion();

	const principles = [
		{ number: '01', key: 'partnership' },
		{ number: '02', key: 'consistency' },
		{ number: '03', key: 'impact' },
		{ number: '04', key: 'integrity' },
	] as const;

	return (
		<section className='relative isolate overflow-hidden bg-linen py-20 sm:py-24 md:py-32'>
			{/* Animated background */}
			<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: 360 }}
					transition={{
						duration: 100,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full border border-primary/[0.06]'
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
					className='absolute -bottom-64 -left-48 h-[40rem] w-[40rem] rounded-full border border-primary/[0.06]'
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
			</div>

			<Wrapper>
				{/* Section heading */}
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

				{/* Principles */}
				<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6'>
					{principles.map((principle, index) => (
						<motion.article
							key={principle.key}
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 35 }
							}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.8,
								delay: shouldReduceMotion ? 0 : index * 0.12,
								ease,
							}}
							className='group relative flex min-h-[270px] flex-col justify-between overflow-hidden border border-primary/15 bg-shell/45 p-7 transition-all duration-700 hover:-translate-y-1 hover:border-primary/30 hover:bg-shell/80 sm:min-h-[300px] sm:p-9 lg:p-11'
						>
							{/* Background number */}
							<span className='pointer-events-none absolute -right-1 -top-9 select-none font-display text-[150px] leading-none text-primary/[0.045] transition-all duration-700 group-hover:text-primary/[0.09] sm:text-[180px]'>
								{principle.number}
							</span>

							{/* Top row */}
							<div className='relative z-10 flex items-center justify-between'>
								<span className='text-xs tracking-[0.25em] text-primary/50'>
									{principle.number}
								</span>

								<div className='h-2 w-2 rounded-full border border-primary/40 transition-all duration-500 group-hover:scale-125 group-hover:bg-primary' />
							</div>

							{/* Content */}
							<div className='relative z-10 mt-12 max-w-lg'>
								<div className='mb-5 h-px w-10 bg-primary/40 transition-all duration-700 group-hover:w-16 group-hover:bg-primary' />

								<h3 className='font-display text-2xl text-primary sm:text-3xl'>
									{t(`principles.${principle.key}.title`)}
								</h3>

								<p className='mt-4 text-sm leading-7 text-primary/65 transition-colors duration-500 group-hover:text-primary/85 sm:text-base sm:leading-8'>
									{t(
										`principles.${principle.key}.description`,
									)}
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

export default AboutHowWeWork;
