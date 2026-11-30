'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const FranchiseProcess = () => {
	const t = useTranslations('Franchise.process');
	const shouldReduceMotion = useReducedMotion();

	const steps = [
		'conversation',
		'review',
		'agreement',
		'preOpening',
		'opening',
	] as const;

	return (
		<section className='relative overflow-hidden bg-linen py-20 sm:py-24 lg:py-32'>
			{/* Background details */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full border border-primary/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-24 top-16 h-[320px] w-[320px] rounded-full border border-primary/[0.07]'
			/>

			<Wrapper className='relative z-10'>
				{/* Heading */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
					className='mb-14 max-w-2xl sm:mb-20'
				>
					<motion.div
						initial={shouldReduceMotion ? false : { width: 0 }}
						whileInView={{ width: 48 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className='mb-6 h-[2px] bg-primary'
					/>

					<h2 className='font-display text-4xl leading-[1.08] text-primary sm:text-5xl lg:text-6xl'>
						{t('title')}
					</h2>

					<p className='mt-5 max-w-xl text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
						{t('description')}
					</p>
				</motion.div>

				{/* Desktop timeline */}
				<div className='relative hidden md:block'>
					{/* Timeline base */}
					<div
						aria-hidden='true'
						className='absolute left-0 right-0 top-[27px] h-px bg-primary/15'
					/>

					{/* Animated timeline */}
					<motion.div
						aria-hidden='true'
						initial={{ scaleX: 0 }}
						whileInView={{ scaleX: 1 }}
						viewport={{ once: true, amount: 0.6 }}
						transition={{
							duration: shouldReduceMotion ? 0 : 1.8,
							ease: [0.22, 1, 0.36, 1],
						}}
						style={{ transformOrigin: 'left' }}
						className='absolute left-0 right-0 top-[27px] h-px bg-primary/70'
					/>

					<div className='grid grid-cols-5 gap-5'>
						{steps.map((step, index) => (
							<motion.article
								key={step}
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, y: 25 }
								}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.3 }}
								transition={{
									duration: 0.7,
									delay: shouldReduceMotion
										? 0
										: 0.15 * index,
									ease: [0.22, 1, 0.36, 1],
								}}
								className='relative'
							>
								{/* Timeline node */}
								<div className='relative z-10 mb-10 flex h-[55px] items-center'>
									<motion.div
										initial={
											shouldReduceMotion
												? false
												: { scale: 0, opacity: 0 }
										}
										whileInView={{ scale: 1, opacity: 1 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.5,
											delay: shouldReduceMotion
												? 0
												: 0.3 + index * 0.15,
										}}
										className='flex h-[55px] w-[55px] items-center justify-center rounded-full border border-primary/30 bg-linen'
									>
										<span className='font-display text-lg text-primary'>
											0{index + 1}
										</span>
									</motion.div>
								</div>

								{/* Step content */}
								<div className='border-t border-primary/20 pt-6'>
									<p className='mb-3 text-[9px] font-medium uppercase tracking-[0.2em] text-primary/40'>
										{t('stepLabel')} 0{index + 1}
									</p>

									<h3 className='max-w-[190px] font-display text-xl leading-tight text-primary lg:text-2xl'>
										{t(`steps.${step}.title`)}
									</h3>

									<p className='mt-4 text-sm leading-7 text-primary/60'>
										{t(`steps.${step}.description`)}
									</p>
								</div>
							</motion.article>
						))}
					</div>
				</div>

				{/* Mobile vertical timeline */}
				<div className='relative md:hidden'>
					<div
						aria-hidden='true'
						className='absolute bottom-8 left-[23px] top-8 w-px bg-primary/15'
					/>

					<motion.div
						aria-hidden='true'
						initial={{ scaleY: 0 }}
						whileInView={{ scaleY: 1 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{
							duration: shouldReduceMotion ? 0 : 1.8,
							ease: [0.22, 1, 0.36, 1],
						}}
						style={{ transformOrigin: 'top' }}
						className='absolute bottom-8 left-[23px] top-8 w-px bg-primary/70'
					/>

					<div className='space-y-9'>
						{steps.map((step, index) => (
							<motion.article
								key={step}
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, x: 20 }
								}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, amount: 0.3 }}
								transition={{
									duration: 0.65,
									delay: shouldReduceMotion ? 0 : index * 0.1,
									ease: [0.22, 1, 0.36, 1],
								}}
								className='relative flex gap-6'
							>
								<div className='relative z-10 flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full border border-primary/30 bg-linen'>
									<span className='font-display text-base text-primary'>
										0{index + 1}
									</span>
								</div>

								<div className='flex-1 border-b border-primary/15 pb-8'>
									<p className='mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-primary/40'>
										{t('stepLabel')} 0{index + 1}
									</p>

									<h3 className='font-display text-2xl leading-tight text-primary'>
										{t(`steps.${step}.title`)}
									</h3>

									<p className='mt-3 text-sm leading-7 text-primary/60'>
										{t(`steps.${step}.description`)}
									</p>
								</div>
							</motion.article>
						))}
					</div>
				</div>

				{/* Closing statement */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7, delay: 0.3 }}
					className='mt-14 flex items-center gap-4 border-t border-primary/15 pt-7 sm:mt-16'
				>
					<span className='h-2 w-2 shrink-0 rounded-full bg-primary' />
					<p className='text-xs leading-6 text-primary/60 sm:text-sm'>
						{t('footer')}
					</p>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default FranchiseProcess;
