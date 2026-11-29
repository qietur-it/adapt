'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const leaders = [
	{
		key: 'leaderOne',
		image: '/leader-one.jpg',
		featured: true,
	},
	{
		key: 'leaderTwo',
		image: '/leader-two.jpg',
	},
	{
		key: 'leaderThree',
		image: '/leader-three.jpg',
	},
	{
		key: 'leaderFour',
		image: '/leader-four.jpg',
	},
	{
		key: 'leaderFive',
		image: '/leader-five.jpg',
	},
	{
		key: 'leaderSix',
		image: '/leader-six.jpg',
	},
	{
		key: 'leaderSeven',
		image: '/leader-seven.jpg',
	},
];

const LeadershipProfiles = () => {
	const t = useTranslations('Leadership');
	const shouldReduceMotion = useReducedMotion() ?? false;

	return (
		<section className='overflow-hidden bg-linen py-24 text-primary sm:py-32 lg:py-40'>
			<Wrapper>
				<div className='mb-16 flex items-end justify-between gap-8 sm:mb-20 lg:mb-24'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='max-w-2xl'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl'>
							{t('profiles.title')}
						</h2>

						<p className='mt-6 max-w-lg text-base leading-8 text-primary/65 sm:text-lg'>
							{t('profiles.description')}
						</p>
					</motion.div>

					<span className='hidden font-mono text-xs tracking-[0.2em] text-primary/40 md:block'>
						ADAPT / LEADERSHIP
					</span>
				</div>

				{/* Featured leader */}
				<motion.article
					initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.15 }}
					transition={{ duration: 0.85, ease }}
					className='mb-16 grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end lg:mb-24 lg:gap-16'
				>
					<div className='relative aspect-[1.15/1] overflow-hidden bg-shell sm:aspect-[1.4/1] md:aspect-[1.15/1]'>
						<div
							style={{
								backgroundImage: `url(${leaders[0].image})`,
							}}
							className='h-full w-full object-cover'
							// loading='lazy'
						/>
						<div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent' />
					</div>

					<div className='pb-2'>
						<span className='mb-6 block font-mono text-[10px] tracking-[0.2em] text-primary/45'>
							01 / LEADERSHIP
						</span>

						<h3 className='max-w-lg font-display text-3xl leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl'>
							{t('profiles.members.leaderOne.name')}
						</h3>

						<p className='mt-3 text-xs font-medium uppercase tracking-[0.16em] text-primary/60'>
							{t('profiles.members.leaderOne.title')}
						</p>

						<div className='my-7 h-px w-full bg-primary/20' />

						<p className='max-w-lg text-sm leading-8 text-primary/70 sm:text-base'>
							{t('profiles.members.leaderOne.bio')}
						</p>
					</div>
				</motion.article>

				{/* Remaining six leaders */}
				<div className='grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20'>
					{leaders.slice(1).map((leader, index) => (
						<motion.article
							key={leader.key}
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 30 }
							}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{
								duration: 0.8,
								delay: shouldReduceMotion
									? 0
									: (index % 3) * 0.12,
								ease,
							}}
						>
							<div className='relative aspect-[0.88/1] overflow-hidden bg-shell'>
								<div
									style={{
										backgroundImage: `url(${leader.image})`,
									}}
									className='h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035]'
									// loading='lazy'
								/>
								<div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent' />
							</div>

							<div className='mt-6 border-t border-primary/20 pt-5'>
								<div className='flex items-baseline justify-between gap-4'>
									<h3 className='font-display text-2xl leading-tight tracking-[-0.03em] sm:text-3xl'>
										{t(
											`profiles.members.${leader.key}.name`,
										)}
									</h3>

									<span className='shrink-0 font-mono text-[10px] tracking-[0.15em] text-primary/40'>
										{String(index + 2).padStart(2, '0')}
									</span>
								</div>

								<p className='mt-2 text-xs font-medium uppercase tracking-[0.14em] text-primary/60'>
									{t(`profiles.members.${leader.key}.title`)}
								</p>

								<p className='mt-5 text-sm leading-7 text-primary/70 sm:text-base sm:leading-8'>
									{t(`profiles.members.${leader.key}.bio`)}
								</p>
							</div>
						</motion.article>
					))}
				</div>
			</Wrapper>
		</section>
	);
};

export default LeadershipProfiles;
