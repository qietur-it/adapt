'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const HomePartnerships = () => {
	const t = useTranslations('Home.partnerships');
	const shouldReduceMotion = useReducedMotion();

	const partnerships = [
		{
			number: '01',
			title: t('government.title'),
			description: t('government.description'),
			button: t('government.button'),
			href: '/for-governments',
		},
		{
			number: '02',
			title: t('owners.title'),
			description: t('owners.description'),
			button: t('owners.button'),
			href: '/for-facility-owners',
		},
	];

	return (
		<section className='relative isolate overflow-hidden bg-shell py-20 sm:py-24 md:py-32'>
			{/* Decorative background */}
			<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: 360 }}
					transition={{
						duration: 100,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -right-40 -top-48 h-[32rem] w-[32rem] rounded-full border border-primary/[0.06]'
				/>

				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: -360 }}
					transition={{
						duration: 120,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -bottom-64 -left-40 h-[38rem] w-[38rem] rounded-full border border-primary/[0.06]'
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

				{/* Partnership options */}
				<div className='grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7'>
					{partnerships.map((item, index) => (
						<motion.div
							key={item.number}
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
							className='group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-primary/15 bg-linen/50 p-7 transition-colors duration-500 hover:bg-linen sm:min-h-[390px] sm:p-10 lg:p-12'
						>
							{/* Number and decorative line */}
							<div className='flex items-center justify-between'>
								<span className='font-display text-sm tracking-[0.2em] text-primary/45'>
									{item.number}
								</span>

								<motion.div
									initial={
										shouldReduceMotion
											? false
											: { width: 0 }
									}
									whileInView={{ width: 40 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.7,
										delay: shouldReduceMotion
											? 0
											: 0.3 + index * 0.15,
										ease,
									}}
									className='h-px bg-primary/35'
								/>
							</div>

							{/* Content */}
							<div className='mt-12 max-w-lg'>
								<h3 className='font-display text-2xl leading-tight text-primary sm:text-3xl lg:text-4xl'>
									{item.title}
								</h3>

								<p className='mt-5 text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
									{item.description}
								</p>
							</div>

							{/* Call to action */}
							<div className='mt-10'>
								<Link
									href={item.href}
									className='group inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-primary px-5 py-3 text-center text-xs uppercase tracking-[0.12em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary sm:px-7 sm:text-sm'
								>
									<span>{item.button}</span>

									<span className='text-base transition-transform duration-500 group-hover/button:translate-x-1'>
										→
									</span>
								</Link>
							</div>

							{/* Hover accent */}
							<div className='absolute bottom-0 left-0 h-[2px] w-0 bg-primary/70 transition-all duration-700 group-hover:w-full' />
						</motion.div>
					))}
				</div>
			</Wrapper>
		</section>
	);
};

export default HomePartnerships;
