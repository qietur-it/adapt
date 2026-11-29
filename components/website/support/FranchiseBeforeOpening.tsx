'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const FranchiseBeforeOpening = () => {
	const t = useTranslations('FranchiseSupport.beforeOpening');
	const shouldReduceMotion = useReducedMotion();

	const stages = t.raw('stages') as {
		title: string;
		description: string;
	}[];

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-32 lg:py-36'>
			{/* Background geometry */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full border border-shell/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-20 -top-20 h-[28rem] w-[28rem] rounded-full border border-shell/[0.07]'
			/>

			<Wrapper>
				{/* Introduction */}
				<motion.div
					initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.8, ease }}
					className='max-w-2xl'
				>
					<span className='mb-8 block h-px w-10 bg-shell/50' />

					<h2 className='font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl'>
						{t('title')}
					</h2>

					<p className='mt-6 max-w-xl text-base leading-8 text-shell/65 sm:text-lg sm:leading-9'>
						{t('description')}
					</p>
				</motion.div>

				{/* Preparation journey */}
				<div className='relative mt-20 lg:mt-28'>
					{/* Connecting line */}
					<div className='absolute bottom-0 left-[27px] top-0 w-px bg-shell/15 sm:left-[35px] lg:bottom-auto lg:left-0 lg:right-0 lg:top-[35px] lg:h-px lg:w-auto'>
						<motion.div
							initial={{ scaleY: 0 }}
							whileInView={{ scaleY: 1 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 1.6, ease }}
							className='h-full w-full origin-top bg-shell/60 lg:hidden'
						/>

						<motion.div
							initial={{ scaleX: 0 }}
							whileInView={{ scaleX: 1 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 1.8, ease }}
							className='hidden h-full w-full origin-left bg-shell/60 lg:block'
						/>
					</div>

					<div className='grid gap-12 lg:grid-cols-5 lg:gap-7'>
						{stages.map((stage, index) => (
							<motion.div
								key={stage.title}
								initial={{
									opacity: 0,
									y: shouldReduceMotion ? 0 : 30,
								}}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.25 }}
								transition={{
									duration: 0.75,
									delay: shouldReduceMotion
										? 0
										: index * 0.13,
									ease,
								}}
								className='relative pl-20 lg:pl-0 lg:pt-24'
							>
								{/* Timeline marker */}
								<div className='absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-shell/30 bg-primary sm:h-[72px] sm:w-[72px] lg:left-0 lg:top-0'>
									<span className='font-display text-xl text-shell/80 sm:text-2xl'>
										{String(index + 1).padStart(2, '0')}
									</span>
								</div>

								{/* Decorative stage line */}
								<motion.div
									initial={{ scaleX: 0 }}
									whileInView={{ scaleX: 1 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.6,
										delay: shouldReduceMotion
											? 0
											: 0.3 + index * 0.13,
										ease,
									}}
									className='absolute left-14 top-7 h-px w-6 origin-left bg-shell/40 sm:left-[72px] lg:left-0 lg:top-[35px] lg:w-12'
								/>

								<div className='max-w-sm'>
									<h3 className='font-display text-2xl leading-tight text-shell sm:text-3xl'>
										{stage.title}
									</h3>

									<p className='mt-4 text-sm leading-7 text-shell/60 sm:text-base sm:leading-8'>
										{stage.description}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseBeforeOpening;
