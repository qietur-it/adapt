'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const resorts = [
	{
		name: 'Adapt Coastal Retreat',
		location: 'Lagos, Nigeria',
		rooms: 48,
		type: 'New Build',
		image: 'images/resorts/coastal-lagos.webp',
	},
	{
		name: 'Adapt Woodland Resort',
		location: 'Cross River, Nigeria',
		rooms: 36,
		type: 'Conversion',
		image: 'images/resorts/woodland-cross-river.webp',
	},
	{
		name: 'Adapt Lakeside Escape',
		location: 'Ogun, Nigeria',
		rooms: 52,
		type: 'New Build',
		image: 'images/resorts/lakeside-ogun.webp',
	},
	{
		name: 'Adapt Highland Lodge',
		location: 'Plateau, Nigeria',
		rooms: 28,
		type: 'Conversion',
		image: 'images/resorts/highland-plateau.webp',
	},
];

const ResortCard = ({
	resort,
	roomsLabel,
	decorative = false,
}: {
	resort: (typeof resorts)[number];
	roomsLabel: string;
	decorative?: boolean;
}) => {
	return (
		<article
			// Named group: only THIS card's hover/focus drives its own image
			tabIndex={decorative ? -1 : 0}
			className='group/card w-[82vw] max-w-[460px] shrink-0 outline-none sm:w-[58vw] lg:w-[40vw] xl:w-[32vw]'
		>
			{/* Image */}
			<div className='relative aspect-[1.2/1] overflow-hidden bg-primary/10 group-focus-visible/card:ring-2 group-focus-visible/card:ring-primary/60 group-focus-visible/card:ring-offset-4 group-focus-visible/card:ring-offset-linen'>
				<div
					role='img'
					aria-label={resort.name}
					className='absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] ease-out group-hover/card:scale-105 group-focus-visible/card:scale-105'
					style={{
						backgroundImage: `url('/${resort.image}')`,
					}}
				/>

				<div className='absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover/card:opacity-100' />

				<span className='absolute bottom-5 left-5 border border-shell/60 bg-primary/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-shell backdrop-blur-sm'>
					{resort.type}
				</span>
			</div>

			{/* Resort information */}
			<div className='flex items-start justify-between gap-5 pt-6'>
				<div className='min-w-0'>
					<h3 className='font-display text-2xl leading-tight text-primary sm:text-3xl'>
						{resort.name}
					</h3>

					<p className='mt-3 text-sm text-primary/55'>
						{resort.location}
					</p>
				</div>

				<div className='shrink-0 border-l border-primary/20 pl-4 pt-1'>
					<span className='block font-display text-xl text-primary sm:text-2xl'>
						{resort.rooms}
					</span>
					<span className='mt-1 block text-[9px] uppercase tracking-[0.16em] text-primary/50'>
						{roomsLabel}
					</span>
				</div>
			</div>
		</article>
	);
};

const OurResortsShowcase = () => {
	const t = useTranslations('OurResorts.showcase');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='overflow-hidden bg-linen py-24 sm:py-28 lg:py-36'>
			<Wrapper>
				{/* Section introduction */}
				<div className='mx-auto mb-14 flex w-full flex-col justify-between gap-8 sm:mb-16'>
					<motion.div
						initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='flex flex-col items-center text-center'
					>
						<span className='mx-auto mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-6 max-w-xl text-base leading-8 text-primary/60 sm:text-lg sm:leading-9'>
							{t('description')}
						</p>
					</motion.div>
				</div>
			</Wrapper>

			{/* Infinite resort carousel (no `group` here, so it can't trigger card hovers) */}
			<motion.div
				initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.15 }}
				transition={{ duration: 0.9, ease }}
				className='resort-carousel relative'
			>
				{/* Edge fades */}
				<div className='pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-linen to-transparent sm:w-20 lg:w-32' />
				<div className='pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-linen to-transparent sm:w-20 lg:w-32' />

				<div className='resort-viewport overflow-hidden'>
					<div className='resort-track flex w-max'>
						{/* First set */}
						<div className='flex shrink-0 gap-6 pr-6 sm:gap-8 sm:pr-8'>
							{resorts.map((resort) => (
								<ResortCard
									key={resort.name}
									resort={resort}
									roomsLabel={t('rooms')}
								/>
							))}
						</div>

						{/* Duplicate set for seamless looping */}
						<div
							className='resort-duplicate flex shrink-0 gap-6 pr-6 sm:gap-8 sm:pr-8'
							aria-hidden='true'
						>
							{resorts.map((resort) => (
								<ResortCard
									key={`duplicate-${resort.name}`}
									resort={resort}
									roomsLabel={t('rooms')}
									decorative
								/>
							))}
						</div>
					</div>
				</div>

				<style jsx global>{`
					@keyframes resort-marquee {
						from {
							transform: translateX(0);
						}
						to {
							transform: translateX(-50%);
						}
					}

					.resort-track {
						animation: resort-marquee 48s linear infinite;
						will-change: transform;
					}

					.resort-carousel:hover .resort-track,
					.resort-carousel:focus-within .resort-track {
						animation-play-state: paused;
					}

					/* Reduced motion: no auto-scroll, let people scroll manually */
					@media (prefers-reduced-motion: reduce) {
						.resort-track {
							animation: none;
						}

						.resort-viewport {
							overflow-x: auto;
						}

						.resort-duplicate {
							display: none;
						}
					}
				`}</style>
			</motion.div>

			{/* Bottom editorial note */}
			<Wrapper>
				<div className='mt-12 flex items-center justify-between border-t border-primary/15 pt-6 sm:mt-16'>
					<span className='text-[10px] uppercase tracking-[0.2em] text-primary/40'>
						{t('footerNote')}
					</span>

					<span className='h-px w-12 bg-primary/30 sm:w-20' />
				</div>
			</Wrapper>
		</section>
	);
};

export default OurResortsShowcase;
