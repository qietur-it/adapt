'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const SustainabilityProgress = () => {
	const t = useTranslations('Sustainability');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const metrics = [
		{ key: 'employment', value: '01' },
		{ key: 'localSpend', value: '02' },
		{ key: 'environment', value: '03' },
	];

	return (
		<section className='relative overflow-hidden bg-shell py-24 text-primary sm:py-32 lg:py-40'>
			<Wrapper>
				<div className='grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='max-w-xl'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl'>
							{t('progress.title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg sm:leading-9'>
							{t('progress.description')}
						</p>
					</motion.div>

					<div className='relative'>
						{/* Decorative reporting axis */}
						<div className='absolute bottom-5 left-[15px] top-5 w-px bg-primary/10 sm:left-[23px]' />

						<div className='space-y-10 sm:space-y-12'>
							{metrics.map((metric, index) => (
								<motion.div
									key={metric.key}
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, x: 24 }
									}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.75,
										delay: shouldReduceMotion
											? 0
											: index * 0.15,
										ease,
									}}
									className='relative grid grid-cols-[32px_1fr] gap-5 sm:grid-cols-[48px_1fr] sm:gap-7'
								>
									<div className='relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-primary/20 bg-shell sm:h-12 sm:w-12'>
										<span className='h-2 w-2 rounded-full bg-primary' />
									</div>

									<div className='border-b border-primary/15 pb-9 sm:pb-11'>
										<div className='mb-3 flex items-center justify-between gap-4'>
											<span className='font-display text-2xl leading-tight sm:text-3xl'>
												{t(
													`progress.items.${metric.key}.title`,
												)}
											</span>

											<span className='font-mono text-[10px] tracking-[0.2em] text-primary/40 sm:text-xs'>
												{metric.value}
											</span>
										</div>

										<p className='max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
											{t(
												`progress.items.${metric.key}.description`,
											)}
										</p>

										<motion.div
											className='mt-6 h-px origin-left bg-primary/35'
											initial={{
												scaleX: shouldReduceMotion
													? 1
													: 0,
											}}
											whileInView={{ scaleX: 1 }}
											viewport={{ once: true }}
											transition={{
												duration: 1,
												delay: shouldReduceMotion
													? 0
													: 0.3 + index * 0.15,
												ease,
											}}
										/>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default SustainabilityProgress;
