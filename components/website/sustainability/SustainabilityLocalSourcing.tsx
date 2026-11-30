'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const SustainabilityLocalSourcing = () => {
	const t = useTranslations('Sustainability');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const reveal = shouldReduceMotion
		? {}
		: {
				initial: { opacity: 0, y: 28 },
				whileInView: { opacity: 1, y: 0 },
				viewport: { once: true, amount: 0.25 },
				transition: { duration: 0.8, ease },
			};

	return (
		<section className='relative overflow-hidden bg-linen py-24 text-primary sm:py-32 lg:py-40'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'>
					<motion.div {...reveal} className='relative z-10 max-w-xl'>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl'>
							{t('localSourcing.title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg sm:leading-9'>
							{t('localSourcing.description')}
						</p>
					</motion.div>

					<motion.div
						{...(shouldReduceMotion
							? {}
							: {
									initial: { opacity: 0, scale: 0.94 },
									whileInView: { opacity: 1, scale: 1 },
									viewport: { once: true, amount: 0.2 },
									transition: { duration: 1, ease },
								})}
						className='relative mx-auto aspect-square w-full max-w-[580px]'
						aria-hidden='true'
					>
						{/* Soft background field */}
						<div className='absolute inset-[8%] rounded-full bg-shell/80' />
						<div className='absolute inset-[17%] rounded-full border border-primary/10' />
						<div className='absolute inset-[29%] rounded-full border border-primary/10' />

						{/* Connection paths */}
						<svg
							viewBox='0 0 560 560'
							className='absolute inset-0 h-full w-full'
							fill='none'
						>
							<motion.path
								d='M280 280 C220 210 170 150 112 116'
								stroke='currentColor'
								strokeOpacity='.28'
								strokeWidth='1.2'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.4, delay: 0.2, ease }}
							/>
							<motion.path
								d='M280 280 C360 205 405 155 450 112'
								stroke='currentColor'
								strokeOpacity='.28'
								strokeWidth='1.2'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 1.4,
									delay: 0.35,
									ease,
								}}
							/>
							<motion.path
								d='M280 280 C205 345 155 390 108 450'
								stroke='currentColor'
								strokeOpacity='.28'
								strokeWidth='1.2'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.4, delay: 0.5, ease }}
							/>
							<motion.path
								d='M280 280 C355 345 405 400 452 450'
								stroke='currentColor'
								strokeOpacity='.28'
								strokeWidth='1.2'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 1.4,
									delay: 0.65,
									ease,
								}}
							/>

							<circle
								cx='112'
								cy='116'
								r='4'
								fill='currentColor'
								fillOpacity='.5'
							/>
							<circle
								cx='450'
								cy='112'
								r='4'
								fill='currentColor'
								fillOpacity='.5'
							/>
							<circle
								cx='108'
								cy='450'
								r='4'
								fill='currentColor'
								fillOpacity='.5'
							/>
							<circle
								cx='452'
								cy='450'
								r='4'
								fill='currentColor'
								fillOpacity='.5'
							/>
						</svg>

						{/* Central resort mark */}
						<div className='absolute left-1/2 top-1/2 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-shell shadow-[0_20px_60px_rgba(35,55,43,0.16)]'>
							<div className='relative flex flex-col items-center'>
								<svg
									viewBox='0 0 100 100'
									className='h-14 w-14 sm:h-16 sm:w-16'
									fill='none'
								>
									<path
										d='M18 58L50 30L82 58V83H18V58Z'
										stroke='currentColor'
										strokeWidth='2'
										strokeLinejoin='round'
									/>
									<path
										d='M37 83V61H63V83M12 58L50 25L88 58'
										stroke='currentColor'
										strokeWidth='2'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
									<path
										d='M50 30V17M44 23C44 16 50 12 50 12C50 12 56 16 56 23'
										stroke='currentColor'
										strokeWidth='2'
										strokeLinecap='round'
									/>
								</svg>
								<span className='mt-1 text-[9px] uppercase tracking-[0.3em] text-shell/65'>
									Adapt
								</span>
							</div>
						</div>

						{/* Supplier nodes */}
						<motion.div
							className='absolute left-[8%] top-[12%] flex h-[25%] w-[25%] items-center justify-center rounded-full border border-primary/10 bg-shell shadow-sm'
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
						>
							<svg
								viewBox='0 0 100 100'
								className='h-[58%] w-[58%]'
								fill='none'
							>
								<path
									d='M50 77C49 55 42 34 26 20M50 77C52 53 63 34 78 23'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M27 20C15 20 12 33 22 40C32 39 35 28 27 20ZM78 23C89 23 91 36 81 43C71 42 69 31 78 23Z'
									fill='#829477'
									fillOpacity='.75'
								/>
								<path
									d='M50 77C34 67 23 68 18 78C29 88 42 87 50 77ZM50 77C65 66 78 68 83 78C72 88 59 87 50 77Z'
									fill='#829477'
									fillOpacity='.5'
								/>
							</svg>
						</motion.div>

						<motion.div
							className='absolute right-[8%] top-[12%] flex h-[25%] w-[25%] items-center justify-center rounded-full border border-primary/10 bg-shell shadow-sm'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 7, 0] }
							}
							transition={{
								duration: 5.5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
						>
							<svg
								viewBox='0 0 100 100'
								className='h-[58%] w-[58%]'
								fill='none'
							>
								<path
									d='M20 72H80L73 36H27L20 72Z'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M31 36C31 25 69 25 69 36M38 36V72M50 36V72M62 36V72'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M38 26C38 18 50 14 50 14C50 14 62 18 62 26'
									stroke='#829477'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</motion.div>

						<motion.div
							className='absolute bottom-[8%] left-[8%] flex h-[25%] w-[25%] items-center justify-center rounded-full border border-primary/10 bg-shell shadow-sm'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 6, 0] }
							}
							transition={{
								duration: 6,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
						>
							<svg
								viewBox='0 0 100 100'
								className='h-[58%] w-[58%]'
								fill='none'
							>
								<path
									d='M50 18V82M50 45C36 27 20 31 19 44C19 56 34 61 50 57M50 62C65 43 81 48 81 61C81 73 65 78 50 74'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M19 44C29 44 39 48 50 57M81 61C70 60 60 65 50 74'
									stroke='#829477'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</motion.div>

						<motion.div
							className='absolute bottom-[8%] right-[8%] flex h-[25%] w-[25%] items-center justify-center rounded-full border border-primary/10 bg-shell shadow-sm'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -6, 0] }
							}
							transition={{
								duration: 5.2,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
						>
							<svg
								viewBox='0 0 100 100'
								className='h-[58%] w-[58%]'
								fill='none'
							>
								<path
									d='M20 76H80M27 76V48L50 29L73 48V76'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M39 76V57H61V76M50 29V17M43 23C43 17 50 13 50 13C50 13 57 17 57 23'
									stroke='#829477'
									strokeWidth='2'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
							</svg>
						</motion.div>

						{/* Subtle orbiting detail */}
						<motion.div
							className='absolute inset-[3%] rounded-full border border-dashed border-primary/10'
							animate={
								shouldReduceMotion ? undefined : { rotate: 360 }
							}
							transition={{
								duration: 70,
								repeat: Infinity,
								ease: 'linear',
							}}
						>
							<span className='absolute left-[18%] top-[5%] h-2 w-2 rounded-full bg-primary/40' />
						</motion.div>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default SustainabilityLocalSourcing;
