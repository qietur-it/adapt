'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const standards = [
	{ key: 'design', mark: 'design' },
	{ key: 'service', mark: 'service' },
	{ key: 'facilities', mark: 'facilities' },
	{ key: 'experience', mark: 'experience' },
] as const;

function StandardMark({ type }: { type: string }) {
	if (type === 'design') {
		return (
			<svg viewBox='0 0 120 100' fill='none' className='h-20 w-24'>
				<path
					d='M15 15H105V85H15V15Z'
					stroke='currentColor'
					strokeWidth='1'
				/>
				<path
					d='M15 38H105M45 15V85M75 15V85'
					stroke='currentColor'
					strokeWidth='0.8'
					opacity='0.45'
				/>
				<path
					d='M45 38H75V62H45V38Z'
					stroke='currentColor'
					strokeWidth='1.2'
				/>
				<path
					d='M60 38V62M45 50H75'
					stroke='currentColor'
					strokeWidth='0.8'
					opacity='0.6'
				/>
				<circle cx='90' cy='73' r='5' fill='currentColor' />
			</svg>
		);
	}

	if (type === 'service') {
		return (
			<svg viewBox='0 0 120 100' fill='none' className='h-20 w-24'>
				<circle
					cx='60'
					cy='50'
					r='35'
					stroke='currentColor'
					strokeWidth='0.8'
					opacity='0.4'
				/>
				<circle
					cx='60'
					cy='50'
					r='24'
					stroke='currentColor'
					strokeWidth='1'
				/>
				<circle
					cx='60'
					cy='50'
					r='12'
					stroke='currentColor'
					strokeWidth='1.2'
				/>
				<path
					d='M60 8V28M60 72V92M18 50H38M82 50H102'
					stroke='currentColor'
					strokeWidth='1'
				/>
				<circle cx='60' cy='50' r='3' fill='currentColor' />
			</svg>
		);
	}

	if (type === 'facilities') {
		return (
			<svg viewBox='0 0 120 100' fill='none' className='h-20 w-24'>
				<path
					d='M15 85V47C15 22 35 10 60 10C85 10 105 22 105 47V85'
					stroke='currentColor'
					strokeWidth='1.2'
				/>
				<path
					d='M30 85V49C30 31 42 22 60 22C78 22 90 31 90 49V85'
					stroke='currentColor'
					strokeWidth='0.8'
					opacity='0.55'
				/>
				<path
					d='M15 85H105M45 85V58C45 49 51 43 60 43C69 43 75 49 75 58V85'
					stroke='currentColor'
					strokeWidth='1'
				/>
				<path
					d='M60 43V85'
					stroke='currentColor'
					strokeWidth='0.8'
					opacity='0.5'
				/>
			</svg>
		);
	}

	return (
		<svg viewBox='0 0 120 100' fill='none' className='h-20 w-24'>
			<path
				d='M10 60C25 60 25 30 40 30C55 30 55 70 70 70C85 70 85 40 110 40'
				stroke='currentColor'
				strokeWidth='1.2'
			/>
			<path
				d='M10 75C25 75 25 45 40 45C55 45 55 85 70 85C85 85 85 55 110 55'
				stroke='currentColor'
				strokeWidth='0.8'
				opacity='0.45'
			/>
			<circle cx='40' cy='30' r='4' fill='currentColor' />
			<circle cx='70' cy='70' r='4' fill='currentColor' />
			<circle cx='110' cy='40' r='4' fill='currentColor' />
		</svg>
	);
}

const FranchiseBrandStandards = () => {
	const t = useTranslations('FranchiseSupport.brandStandards');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='overflow-hidden bg-linen py-24 sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='lg:sticky lg:top-28 lg:h-fit'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-xl font-display text-4xl leading-[1.12] text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-md text-base leading-8 text-primary/70 sm:text-lg'>
							{t('description')}
						</p>

						<div className='mt-12 hidden border-t border-primary/15 pt-7 lg:block'>
							<div className='flex items-center gap-3'>
								<span className='h-2 w-2 rounded-full bg-primary/70' />
								<span className='text-xs uppercase tracking-[0.2em] text-primary/55'>
									{t('principle')}
								</span>
							</div>
						</div>
					</motion.div>

					<div className='border-t border-primary/20'>
						{standards.map((standard, index) => (
							<motion.article
								key={standard.key}
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, x: 35 }
								}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, amount: 0.25 }}
								transition={{
									duration: 0.75,
									delay: shouldReduceMotion ? 0 : index * 0.1,
									ease,
								}}
								className='group grid grid-cols-[1fr_auto] items-center gap-5 border-b border-primary/20 py-8 sm:py-10 md:grid-cols-[1fr_120px] md:gap-10'
							>
								<div className='max-w-md'>
									<h3 className='font-display text-2xl text-primary transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl'>
										{t(`items.${standard.key}.title`)}
									</h3>

									<p className='mt-3 text-sm leading-7 text-primary/65 sm:text-base'>
										{t(`items.${standard.key}.description`)}
									</p>
								</div>

								<div className='flex h-24 w-24 items-center justify-center text-primary/70 transition-all duration-700 group-hover:rotate-3 group-hover:text-primary sm:h-28 sm:w-28'>
									<StandardMark type={standard.mark} />
								</div>
							</motion.article>
						))}
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseBrandStandards;
