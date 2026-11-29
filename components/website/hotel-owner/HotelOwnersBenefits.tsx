'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const benefits = [
	{ key: 'positioning', symbol: '✳', position: 'lg:col-span-2' },
	{ key: 'standards', symbol: '◇', position: '' },
	{ key: 'training', symbol: '⌁', position: '' },
	{ key: 'purchasing', symbol: '↗', position: '' },
	{ key: 'marketing', symbol: '◌', position: '' },
	{ key: 'support', symbol: '◎', position: 'lg:col-span-2' },
] as const;

const HotelOwnersBenefits = () => {
	const t = useTranslations('HotelOwners.benefits');
	const reduceMotion = useReducedMotion();

	return (
		<section className='relative isolate overflow-hidden bg-primary py-20 text-shell sm:py-24 lg:py-32'>
			{/* Atmospheric background */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full border border-shell/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-20 -top-20 h-[28rem] w-[28rem] rounded-full border border-shell/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/2 translate-y-1/2 rounded-full border border-shell/[0.05]'
			/>

			<Wrapper>
				{/* Main editorial heading */}
				<div className='grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20'>
					<motion.h2
						initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.85, ease }}
						className='max-w-3xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]'
					>
						{t('title')}
					</motion.h2>

					<motion.p
						initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.85, delay: 0.12, ease }}
						className='max-w-lg text-sm leading-7 text-shell/65 sm:text-base sm:leading-8 lg:justify-self-end'
					>
						{t('description')}
					</motion.p>
				</div>

				{/* Central ownership ecosystem */}
				<div className='relative mt-16 lg:mt-24'>
					{/* Connecting lines behind the benefit items */}
					<div
						aria-hidden='true'
						className='pointer-events-none absolute left-1/2 top-1/2 hidden h-px w-full -translate-x-1/2 -translate-y-1/2 bg-shell/10 lg:block'
					/>

					<div className='grid gap-px overflow-hidden border border-shell/15 bg-shell/15 sm:grid-cols-2 lg:grid-cols-4'>
						{benefits.map((benefit, index) => (
							<motion.article
								key={benefit.key}
								initial={{
									opacity: 0,
									y: reduceMotion ? 0 : 24,
								}}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{
									duration: 0.7,
									delay: reduceMotion ? 0 : index * 0.08,
									ease,
								}}
								className={`group relative flex min-h-[245px] flex-col justify-between overflow-hidden bg-primary p-6 transition-colors duration-500 hover:bg-[#514738] sm:min-h-[270px] sm:p-8 ${benefit.position}`}
							>
								{/* Hover detail */}
								<div
									aria-hidden='true'
									className='pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-shell/10 transition-transform duration-700 group-hover:scale-125'
								/>

								<div className='relative flex items-start justify-between'>
									<span className='flex h-11 w-11 items-center justify-center rounded-full border border-shell/20 text-xl text-shell/75 transition-all duration-500 group-hover:border-shell/60 group-hover:bg-shell group-hover:text-primary'>
										{benefit.symbol}
									</span>

									<span className='text-[9px] uppercase tracking-[0.2em] text-shell/35'>
										{t('systemLabel')}
									</span>
								</div>

								<div className='relative mt-12'>
									<h3 className='max-w-sm font-display text-2xl leading-tight tracking-[-0.025em] sm:text-[1.8rem]'>
										{t(`items.${benefit.key}.title`)}
									</h3>

									<p className='mt-3 max-w-md text-sm leading-7 text-shell/60'>
										{t(`items.${benefit.key}.description`)}
									</p>
								</div>
							</motion.article>
						))}
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersBenefits;
