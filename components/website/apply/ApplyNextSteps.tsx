'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const ApplyNextSteps = () => {
	const t = useTranslations('Apply.nextSteps');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const steps = ['review', 'contact', 'next'];

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
					>
						<span className='mb-8 block h-px w-10 bg-shell/50' />

						<h2 className='max-w-md font-display text-4xl leading-[1.08] text-shell sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-md text-base leading-8 text-shell/70 sm:text-lg'>
							{t('description')}
						</p>
					</motion.div>

					<div className='relative'>
						{/* Connecting line */}
						<div className='absolute bottom-10 left-[19px] top-8 w-px bg-shell/20 sm:left-[23px]' />

						<div className='space-y-10 sm:space-y-14'>
							{steps.map((step, index) => (
								<motion.div
									key={step}
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, x: 24 }
									}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.7,
										delay: shouldReduceMotion
											? 0
											: index * 0.12,
										ease,
									}}
									className='relative flex gap-6 sm:gap-8'
								>
									<div className='relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border border-shell/40 bg-primary text-sm text-shell transition-colors duration-300 sm:h-12 sm:w-12'>
										{index + 1}
									</div>

									<div className='flex-1 border-b border-shell/20 pb-9 sm:pb-12'>
										<h3 className='font-display text-2xl text-shell sm:text-3xl'>
											{t(`steps.${step}.title`)}
										</h3>

										<p className='mt-4 max-w-lg text-sm leading-7 text-shell/65 sm:text-base'>
											{t(`steps.${step}.description`)}
										</p>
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

export default ApplyNextSteps;
