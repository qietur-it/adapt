'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import convBefore from '@/public/images/facility-owners/conv-before.webp';
import convAfter from '@/public/images/facility-owners/conv-after.webp';
import convWorkers from '@/public/images/facility-owners/conv-workers.webp';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersConversion = () => {
	const t = useTranslations('HotelOwners.conversion');
	const reduceMotion = useReducedMotion();

	const steps = [
		'assessment',
		'planning',
		'transformation',
		'reopening',
	] as const;

	return (
		<section className='relative isolate overflow-hidden bg-linen py-20 text-primary sm:py-24 lg:py-32'>
			{/* Background atmosphere */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-36 top-20 h-[32rem] w-[32rem] rounded-full border border-primary/[0.06]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-20 top-36 h-[22rem] w-[22rem] rounded-full border border-primary/[0.06]'
			/>

			<Wrapper>
				{/* Section heading */}
				<div className='grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20'>
					<motion.div
						initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
					>
						<div className='mb-7 flex items-center gap-3'>
							<span className='h-px w-9 bg-primary/50' />
						</div>

						<h2 className='max-w-2xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.8rem]'>
							{t('title')}
						</h2>
					</motion.div>

					<motion.p
						initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, delay: 0.12, ease }}
						className='max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8 lg:justify-self-end'
					>
						{t('description')}
					</motion.p>
				</div>

				{/* Transformation visual */}
				<div className='mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20'>
					{/* Before and after photography */}
					<div className='group relative aspect-[1/1.04] w-full'>
						{/* Existing property: muted, regains colour on hover */}
						<motion.div
							initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 1, ease }}
							className='absolute start-0 top-0 aspect-[4/5] w-[56%] overflow-hidden'
						>
							<Image
								src={convBefore}
								alt=''
								fill
								placeholder='blur'
								sizes='(min-width: 1024px) 30vw, 56vw'
								className='object-cover grayscale-[0.85] sepia-[0.35] transition-[filter,transform] duration-1000 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:sepia-0'
							/>

							<span className='absolute start-3 top-3 bg-linen/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary/70 sm:start-4 sm:top-4'>
								{t('visual.existingLabel')}
							</span>
						</motion.div>

						{/* The Adapt resort */}
						<motion.div
							initial={{ opacity: 0, y: reduceMotion ? 0 : 32 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 1, delay: 0.2, ease }}
							className='absolute bottom-0 end-0 aspect-[4/5] w-[62%] overflow-hidden border-[6px] border-linen shadow-[0_30px_60px_-20px_rgba(60,48,32,0.45)]'
						>
							<Image
								src={convAfter}
								alt=''
								fill
								placeholder='blur'
								sizes='(min-width: 1024px) 34vw, 62vw'
								className='object-cover transition-transform duration-1000 group-hover:scale-[1.04]'
							/>

							<span className='absolute end-3 top-3 bg-primary px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-shell sm:end-4 sm:top-4'>
								{t('visual.adaptLabel')}
							</span>
						</motion.div>

						{/* The transformation in progress */}
						<motion.div
							initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.7 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.5, ease }}
							className='absolute start-[38%] top-[67%] z-10 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2'
						>
							<div className='relative h-24 w-24 overflow-hidden rounded-full border-4 border-linen shadow-xl sm:h-32 sm:w-32'>
								<Image
									src={convWorkers}
									alt=''
									fill
									placeholder='blur'
									sizes='256px'
									className='origin-[42%_40%] scale-[1.9] object-cover'
								/>
							</div>

							<span className='absolute -bottom-1 -end-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-base text-shell shadow-lg rtl:-scale-x-100 sm:h-11 sm:w-11'>
								↗
							</span>
						</motion.div>

						{/* Caption */}
						<p className='absolute bottom-0 start-0 max-w-[30%] text-[9px] font-semibold uppercase leading-5 tracking-[0.18em] text-primary/60'>
							<span className='mb-3 block h-px w-8 bg-primary/40' />
							{t('visual.caption')}
						</p>
					</div>

					{/* Conversion narrative */}
					<div className='relative'>
						<motion.div
							initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 0.8, ease }}
						>
							<span className='text-[9px] font-semibold uppercase tracking-[0.22em] text-primary/45'>
								{t('processLabel')}
							</span>

							<h3 className='mt-4 max-w-md font-display text-2xl leading-tight sm:text-3xl'>
								{t('processTitle')}
							</h3>

							<p className='mt-4 max-w-md text-sm leading-7 text-primary/60'>
								{t('processDescription')}
							</p>
						</motion.div>

						<div className='mt-9 border-t border-primary/15'>
							{steps.map((step) => (
								<motion.div
									key={step}
									initial={{
										opacity: 0,
										x: reduceMotion ? 0 : 20,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{ duration: 0.7, ease }}
									className='group flex gap-5 border-b border-primary/15 py-5'
								>
									<span className='mt-2 h-2 w-2 shrink-0 rounded-full border border-primary/50 transition-all duration-500 group-hover:scale-125 group-hover:bg-primary' />

									<div>
										<h4 className='font-display text-lg leading-tight sm:text-xl'>
											{t(`steps.${step}.title`)}
										</h4>
										<p className='mt-2 max-w-md text-sm leading-7 text-primary/60'>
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

export default HotelOwnersConversion;
