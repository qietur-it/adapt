'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const FranchiseRightForYou = () => {
	const t = useTranslations('Franchise.rightForYou');
	const shouldReduceMotion = useReducedMotion();

	const audiences = [
		{ key: 'owners', position: 'left-0 top-[8%]', delay: 0 },
		{ key: 'governments', position: 'right-0 top-[8%]', delay: 0.2 },
		{
			key: 'investors',
			position: 'bottom-[2%] left-1/2 -translate-x-1/2',
			delay: 0.4,
		},
	] as const;

	const criteria = ['location', 'capacity', 'commitment'] as const;

	return (
		<section className='relative isolate overflow-hidden bg-primary py-20 text-shell sm:py-24 lg:py-32'>
			{/* Background atmosphere */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 opacity-[0.07]'
				style={{
					backgroundImage:
						'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
					backgroundSize: '70px 70px',
				}}
			/>

			<motion.div
				aria-hidden='true'
				animate={shouldReduceMotion ? undefined : { rotate: 360 }}
				transition={{
					duration: 100,
					repeat: Infinity,
					ease: 'linear',
				}}
				className='pointer-events-none absolute -right-52 -top-56 h-[600px] w-[600px] rounded-full border border-shell/[0.08]'
			/>

			<motion.div
				aria-hidden='true'
				animate={shouldReduceMotion ? undefined : { rotate: -360 }}
				transition={{
					duration: 75,
					repeat: Infinity,
					ease: 'linear',
				}}
				className='pointer-events-none absolute -bottom-72 -left-48 h-[650px] w-[650px] rounded-full border border-shell/[0.07]'
			/>

			<Wrapper className='relative z-10'>
				<div className='grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16 xl:gap-24'>
					{/* Text content */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 30 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
						className='max-w-2xl'
					>
						<motion.div
							initial={shouldReduceMotion ? false : { width: 0 }}
							whileInView={{ width: 48 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.2 }}
							className='mb-7 h-[2px] bg-shell'
						/>

						<p className='mb-5 text-[10px] font-medium uppercase tracking-[0.28em] text-shell/55 sm:text-xs'>
							{t('eyebrow')}
						</p>

						<h2 className='font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl xl:text-7xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-xl text-sm leading-8 text-shell/70 sm:text-base sm:leading-9'>
							{t('description')}
						</p>

						{/* Qualification criteria */}
						<div className='mt-10 border-t border-shell/20 pt-7'>
							<p className='mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-shell/45'>
								{t('criteriaTitle')}
							</p>

							<div className='flex flex-wrap gap-3'>
								{criteria.map((item, index) => (
									<motion.div
										key={item}
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 12 }
										}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.6,
											delay: shouldReduceMotion
												? 0
												: 0.3 + index * 0.12,
										}}
										className='flex items-center gap-2.5 border border-shell/20 px-4 py-3'
									>
										<span className='h-1.5 w-1.5 rounded-full bg-shell/80' />
										<span className='text-xs tracking-wide text-shell/80 sm:text-sm'>
											{t(`criteria.${item}`)}
										</span>
									</motion.div>
								))}
							</div>
						</div>
					</motion.div>

					{/* Animated partnership visual */}
					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, scale: 0.9 }
						}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
						className='relative mx-auto aspect-square w-full max-w-[510px]'
					>
						{/* Orbit rings */}
						<motion.div
							aria-hidden='true'
							animate={
								shouldReduceMotion ? undefined : { rotate: 360 }
							}
							transition={{
								duration: 45,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-[8%] rounded-full border border-shell/20'
						>
							<span className='absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-shell' />
						</motion.div>

						<motion.div
							aria-hidden='true'
							animate={
								shouldReduceMotion
									? undefined
									: { rotate: -360 }
							}
							transition={{
								duration: 60,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-[19%] rounded-full border border-dashed border-shell/25'
						>
							<span className='absolute right-[13%] top-[13%] h-2 w-2 rounded-full bg-shell/60' />
						</motion.div>

						<div className='absolute inset-[29%] rounded-full border border-shell/15' />

						{/* Central visual */}
						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -8, 0], scale: [1, 1.025, 1] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute left-1/2 top-1/2 z-10 flex aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-shell/30 bg-shell/[0.08] text-center shadow-[0_0_80px_rgba(255,255,255,0.06)] backdrop-blur-sm'
						>
							<span className='font-display text-5xl text-shell sm:text-6xl'>
								A.
							</span>
							<span className='mt-2 text-[8px] uppercase tracking-[0.2em] text-shell/65 sm:text-[9px]'>
								{t('visual.centerLabel')}
							</span>
						</motion.div>

						{/* Connecting nodes */}
						{audiences.map((audience) => (
							<motion.div
								key={audience.key}
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, scale: 0.7 }
								}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.7,
									delay: shouldReduceMotion
										? 0
										: 0.4 + audience.delay,
									ease: [0.22, 1, 0.36, 1],
								}}
								animate={
									shouldReduceMotion
										? undefined
										: { y: [0, -6, 0] }
								}
								style={{
									animationDelay: `${audience.delay}s`,
								}}
								className={`absolute z-20 ${audience.position}`}
							>
								<div className='flex min-w-[112px] items-center gap-2.5 border border-shell/25 bg-primary/90 px-3 py-3 shadow-xl backdrop-blur-md sm:min-w-[145px] sm:gap-3 sm:px-4'>
									<span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-shell/35 text-[10px] text-shell sm:h-9 sm:w-9 sm:text-xs'>
										{audience.key === 'owners'
											? '01'
											: audience.key === 'governments'
												? '02'
												: '03'}
									</span>

									<span className='text-[9px] font-medium uppercase tracking-[0.12em] text-shell sm:text-[10px]'>
										{t(`audiences.${audience.key}`)}
									</span>
								</div>
							</motion.div>
						))}

						{/* Subtle pulse around the center */}
						{!shouldReduceMotion && (
							<motion.div
								aria-hidden='true'
								animate={{
									scale: [1, 1.25],
									opacity: [0.35, 0],
								}}
								transition={{
									duration: 3,
									repeat: Infinity,
									ease: 'easeOut',
								}}
								className='absolute left-1/2 top-1/2 aspect-square w-[35%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-shell/40'
							/>
						)}
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseRightForYou;
