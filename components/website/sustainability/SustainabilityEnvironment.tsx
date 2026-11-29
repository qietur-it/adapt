'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const SustainabilityEnvironment = () => {
	const t = useTranslations('Sustainability');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const reveal = shouldReduceMotion
		? {}
		: {
				initial: { opacity: 0, y: 24 },
				whileInView: { opacity: 1, y: 0 },
				viewport: { once: true, amount: 0.3 },
				transition: { duration: 0.8, ease },
			};

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-32 lg:py-40'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24'>
					<motion.div {...reveal} className='relative z-10 max-w-xl'>
						<span className='mb-8 block h-px w-10 bg-shell/50' />

						<h2 className='font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl'>
							{t('environment.title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-shell/70 sm:text-lg sm:leading-9'>
							{t('environment.description')}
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
						{/* Atmospheric background */}
						<div className='absolute inset-[8%] rounded-full border border-shell/10' />
						<div className='absolute inset-[19%] rounded-full border border-shell/10' />
						<div className='absolute inset-[30%] rounded-full border border-shell/10' />

						{/* Three-part cycle */}
						<motion.svg
							viewBox='0 0 560 560'
							className='absolute inset-0 h-full w-full'
							fill='none'
						>
							<motion.circle
								cx='280'
								cy='280'
								r='178'
								stroke='currentColor'
								strokeOpacity='.25'
								strokeWidth='1'
								strokeDasharray='4 9'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 2, ease }}
							/>
							<motion.circle
								cx='280'
								cy='280'
								r='126'
								stroke='currentColor'
								strokeOpacity='.18'
								strokeWidth='1'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.6, delay: 0.2, ease }}
							/>
						</motion.svg>

						{/* Central living landscape */}
						<div className='absolute left-1/2 top-1/2 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-shell/15 bg-shell/[0.06]'>
							<svg
								viewBox='0 0 180 180'
								className='h-[78%] w-[78%]'
								fill='none'
							>
								<path
									d='M27 133C54 119 78 116 99 123C119 129 139 125 154 115'
									stroke='#B7C6A8'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M90 125C87 95 92 69 109 45'
									stroke='#B7C6A8'
									strokeWidth='2.5'
									strokeLinecap='round'
								/>
								<path
									d='M107 48C83 47 72 31 76 17C98 17 111 30 107 48Z'
									fill='#829477'
								/>
								<path
									d='M108 73C129 49 151 55 155 71C144 88 124 88 108 73Z'
									fill='#A7B99A'
								/>
								<path
									d='M91 96C69 77 48 83 45 99C57 114 76 112 91 96Z'
									fill='#829477'
								/>
								<path
									d='M28 133C48 146 68 151 91 151C117 151 137 143 154 132'
									stroke='#B7C6A8'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M37 133L43 123M55 140L62 128M122 141L128 131M140 135L147 125'
									stroke='#B7C6A8'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
							</svg>
						</div>

						{/* Energy node */}
						<motion.div
							className='absolute left-[36%] top-[1%] flex h-[27%] w-[27%] items-center justify-center rounded-full border border-shell/15 bg-[#334F3E] shadow-xl shadow-black/10'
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
								<circle
									cx='50'
									cy='50'
									r='30'
									stroke='#D4DDBE'
									strokeWidth='1.5'
									strokeOpacity='.6'
								/>
								<path
									d='M55 20L35 54H49L43 80L67 43H52L55 20Z'
									fill='#D4DDBE'
									stroke='#D4DDBE'
									strokeLinejoin='round'
								/>
							</svg>
						</motion.div>

						{/* Water node */}
						<motion.div
							className='absolute bottom-[9%] left-[2%] flex h-[27%] w-[27%] items-center justify-center rounded-full border border-shell/15 bg-[#334F3E] shadow-xl shadow-black/10'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 7, 0] }
							}
							transition={{
								duration: 5.6,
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
									d='M50 15C50 15 25 46 25 62C25 77 36 87 50 87C64 87 75 77 75 62C75 46 50 15 50 15Z'
									stroke='#B7C6D0'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M38 65C39 73 44 77 52 77'
									stroke='#B7C6D0'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</motion.div>

						{/* Waste node */}
						<motion.div
							className='absolute bottom-[9%] right-[2%] flex h-[27%] w-[27%] items-center justify-center rounded-full border border-shell/15 bg-[#334F3E] shadow-xl shadow-black/10'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -6, 0] }
							}
							transition={{
								duration: 5.3,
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
									d='M28 36H72L68 80H32L28 36Z'
									stroke='#D4DDBE'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M23 28H77M41 28V20H59V28M42 45L46 69M58 45L54 69'
									stroke='#D4DDBE'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</motion.div>

						{/* Orbiting point */}
						<motion.div
							className='absolute inset-[3%] rounded-full'
							animate={
								shouldReduceMotion ? undefined : { rotate: 360 }
							}
							transition={{
								duration: 50,
								repeat: Infinity,
								ease: 'linear',
							}}
						>
							<span className='absolute right-[15%] top-[16%] h-2.5 w-2.5 rounded-full bg-[#B7C6A8]' />
						</motion.div>

						{/* Connecting accents */}
						<div className='absolute left-[49%] top-[24%] h-[12%] w-px bg-shell/20' />
						<div className='absolute bottom-[24%] left-[28%] h-px w-[17%] rotate-[-40deg] bg-shell/20' />
						<div className='absolute bottom-[24%] right-[28%] h-px w-[17%] rotate-[40deg] bg-shell/20' />
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default SustainabilityEnvironment;
