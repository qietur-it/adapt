'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const ApplyHero = () => {
	const t = useTranslations('Apply');
	const shouldReduceMotion = useReducedMotion() ?? false;

	return (
		<section className='relative isolate overflow-hidden bg-linen pb-16 pt-32 text-primary sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40'>
			{/* Subtle background grid */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] opacity-[0.3] lg:block'
				style={{
					backgroundImage:
						'linear-gradient(to right, rgba(35,55,43,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,55,43,0.08) 1px, transparent 1px)',
					backgroundSize: '64px 64px',
					maskImage: 'linear-gradient(to left, black, transparent)',
				}}
			/>

			<Wrapper className='relative z-10'>
				<div className='grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20'>
					{/* Heading */}
					<div className='max-w-3xl'>
						<motion.span
							initial={shouldReduceMotion ? false : { scaleX: 0 }}
							animate={{ scaleX: 1 }}
							transition={{ duration: 0.9, ease }}
							className='mb-8 block h-px w-12 origin-left bg-primary/50'
						/>

						<motion.h1
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 32 }
							}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, delay: 0.12, ease }}
							className='font-display text-5xl leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl xl:text-[5.8rem]'
						>
							{t('hero.title')}
						</motion.h1>

						<motion.p
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 18 }
							}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.3, ease }}
							className='mt-7 max-w-md text-base leading-8 text-primary/65 sm:text-lg'
						>
							{t('hero.description')}
						</motion.p>
					</div>

					{/* Application progress motif */}
					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, y: 24, scale: 0.96 }
						}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{ duration: 1, delay: 0.25, ease }}
						className='relative mx-auto w-full max-w-[420px]'
						aria-hidden='true'
					>
						<div className='relative overflow-hidden rounded-[2px] border border-primary/15 bg-shell p-7 shadow-[0_24px_70px_rgba(35,55,43,0.07)] sm:p-9'>
							<div className='flex items-center justify-between border-b border-primary/10 pb-6'>
								<span className='font-mono text-[10px] tracking-[0.2em] text-primary/50'>
									ADAPT / APPLICATION
								</span>

								<span className='h-2 w-2 rounded-full bg-[#829477]' />
							</div>

							<div className='py-9'>
								<div className='mb-5 flex items-end justify-between'>
									<span className='font-display text-3xl tracking-[-0.04em] sm:text-4xl'>
										10
									</span>
									<span className='pb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/45'>
										MINUTES
									</span>
								</div>

								<div className='h-[3px] w-full overflow-hidden bg-primary/10'>
									<motion.div
										initial={{ scaleX: 0 }}
										animate={{ scaleX: 0.72 }}
										transition={{
											duration: 1.4,
											delay: 0.7,
											ease,
										}}
										className='h-full origin-left bg-primary'
									/>
								</div>
							</div>

							<div className='space-y-5'>
								{[0, 1, 2].map((item) => (
									<div
										key={item}
										className='flex items-center gap-4'
									>
										<div className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/20'>
											<span className='h-1.5 w-1.5 rounded-full bg-primary/50' />
										</div>

										<div className='flex-1 space-y-2'>
											<div
												className='h-[5px] rounded-full bg-primary/15'
												style={{
													width: `${76 - item * 13}%`,
												}}
											/>
											<div
												className='h-[4px] rounded-full bg-primary/[0.07]'
												style={{
													width: `${55 - item * 8}%`,
												}}
											/>
										</div>
									</div>
								))}
							</div>

							<div className='mt-8 flex items-center justify-between border-t border-primary/10 pt-5'>
								<span className='font-mono text-[9px] tracking-[0.18em] text-primary/40'>
									YOUR NEXT CHAPTER
								</span>
								<svg
									viewBox='0 0 24 24'
									className='h-5 w-5 text-primary/60'
									fill='none'
								>
									<path
										d='M4 12H20M13 5L20 12L13 19'
										stroke='currentColor'
										strokeWidth='1.5'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
								</svg>
							</div>
						</div>

						{/* Floating corner detail */}
						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -7, 0] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute -right-3 -top-5 flex h-14 w-14 items-center justify-center border border-primary/15 bg-linen sm:-right-5 sm:-top-6 sm:h-16 sm:w-16'
						>
							<svg
								viewBox='0 0 40 40'
								className='h-7 w-7 text-primary'
								fill='none'
							>
								<path
									d='M20 4V36M4 20H36M9 9L31 31M31 9L9 31'
									stroke='currentColor'
									strokeOpacity='.45'
									strokeWidth='1'
								/>
								<circle
									cx='20'
									cy='20'
									r='5'
									fill='currentColor'
								/>
							</svg>
						</motion.div>
					</motion.div>
				</div>

				<motion.div
					initial={shouldReduceMotion ? false : { scaleX: 0 }}
					animate={{ scaleX: 1 }}
					transition={{ duration: 1, delay: 0.6, ease }}
					className='mt-16 h-px w-full origin-left bg-primary/15 sm:mt-20 lg:mt-24'
				/>
			</Wrapper>
		</section>
	);
};

export default ApplyHero;
