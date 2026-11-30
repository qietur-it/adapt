'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const AboutMeetTeam = () => {
	const t = useTranslations('About.meetTeam');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='relative isolate overflow-hidden bg-shell py-20 sm:py-24 md:py-32'>
			{/* Animated background */}
			<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: 360 }}
					transition={{
						duration: 90,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full border border-primary/[0.07]'
				>
					<div className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-primary/30' />
				</motion.div>

				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: -360 }}
					transition={{
						duration: 110,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -bottom-64 -left-40 h-[40rem] w-[40rem] rounded-full border border-primary/[0.07]'
				/>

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
				<div className='relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20'>
					{/* Left content */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, x: -35 }
						}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.9, ease }}
						className='relative z-10'
					>
						<motion.div
							initial={shouldReduceMotion ? false : { width: 0 }}
							whileInView={{ width: 48 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, ease }}
							className='mb-7 h-px bg-primary/60'
						/>

						<h2 className='max-w-xl font-display text-3xl leading-[1.15] text-primary sm:text-4xl md:text-5xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-sm leading-8 text-primary/65 sm:text-base'>
							{t('description')}
						</p>

						<Link
							href='/leadership-team'
							className='group mt-9 inline-flex min-h-14 items-center justify-between gap-8 border border-primary bg-primary px-7 py-4 text-xs uppercase tracking-[0.13em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary sm:px-9'
						>
							<span>{t('button')}</span>
							<span className='text-lg transition-transform duration-500 group-hover:translate-x-1'>
								→
							</span>
						</Link>
					</motion.div>

					{/* Right visual */}
					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, scale: 0.92 }
						}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 1, delay: 0.15, ease }}
						className='relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center'
					>
						{/* Orbital rings */}
						<motion.div
							animate={shouldReduceMotion ? {} : { rotate: 360 }}
							transition={{
								duration: 35,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-[5%] rounded-full border border-primary/15'
						>
							<span className='absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-primary/60' />
						</motion.div>

						<motion.div
							animate={shouldReduceMotion ? {} : { rotate: -360 }}
							transition={{
								duration: 45,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-[17%] rounded-full border border-primary/20'
						>
							<span className='absolute bottom-7 right-7 h-2.5 w-2.5 rounded-full bg-primary/50' />
						</motion.div>

						<div className='absolute inset-[29%] rounded-full border border-primary/15' />

						{/* Central emblem */}
						<motion.div
							animate={
								shouldReduceMotion ? {} : { y: [0, -8, 0] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='relative z-10 flex h-[45%] w-[45%] flex-col items-center justify-center rounded-full bg-primary text-center text-shell shadow-[0_20px_60px_rgba(38,59,48,0.15)]'
						>
							<span className='font-display text-5xl sm:text-6xl'>
								A.
							</span>
							<span className='mt-2 text-[8px] uppercase tracking-[0.3em] text-shell/60 sm:text-[10px]'>
								Adapt Resorts
							</span>
						</motion.div>

						{/* Floating labels */}
						<motion.div
							animate={
								shouldReduceMotion ? {} : { y: [0, -6, 0] }
							}
							transition={{
								duration: 4,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute right-0 top-[19%] border border-primary/15 bg-shell/90 px-4 py-3 shadow-sm backdrop-blur-sm sm:right-[-2%]'
						>
							<span className='block text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								{t('fields.hospitality')}
							</span>
							<span className='mt-1 block font-display text-sm text-primary'>
								{t('fields.operations')}
							</span>
						</motion.div>

						<motion.div
							animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
							transition={{
								duration: 4.5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute bottom-[19%] left-0 border border-primary/15 bg-shell/90 px-4 py-3 shadow-sm backdrop-blur-sm sm:left-[-2%]'
						>
							<span className='block text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								{t('fields.strategy')}
							</span>
							<span className='mt-1 block font-display text-sm text-primary'>
								{t('fields.development')}
							</span>
						</motion.div>

						<motion.div
							animate={
								shouldReduceMotion ? {} : { y: [0, -5, 0] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute bottom-[5%] right-[12%] border border-primary/15 bg-shell/90 px-4 py-3 shadow-sm backdrop-blur-sm'
						>
							<span className='block text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								{t('fields.partnerships')}
							</span>
							<span className='mt-1 block font-display text-sm text-primary'>
								{t('fields.finance')}
							</span>
						</motion.div>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default AboutMeetTeam;
