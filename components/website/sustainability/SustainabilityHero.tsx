'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const SustainabilityHero = () => {
	const t = useTranslations('Sustainability.hero');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='relative min-h-[590px] overflow-hidden bg-shell pb-16 pt-36 sm:min-h-[640px] sm:pb-20 sm:pt-40 lg:min-h-[690px] lg:pb-24 lg:pt-44'>
			<Wrapper>
				<div className='grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 32 }
						}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, ease }}
						className='relative z-10'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h1 className='max-w-3xl font-display text-5xl leading-[1.06] tracking-tight text-primary sm:text-6xl lg:text-7xl xl:text-[5.5rem]'>
							{t('title')}
						</h1>

						<motion.p
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 20 }
							}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.15, ease }}
							className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg sm:leading-9'
						>
							{t('description')}
						</motion.p>
					</motion.div>

					{/* Nature-inspired landscape illustration */}
					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, scale: 0.94 }
						}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 1.1, ease }}
						className='relative mx-auto aspect-[1.08/1] w-full max-w-[520px] lg:ml-auto'
					>
						<div className='absolute inset-[7%] rounded-full border border-primary/10' />
						<div className='absolute inset-[16%] rounded-full border border-primary/10' />

						<svg
							viewBox='0 0 520 480'
							fill='none'
							className='relative h-full w-full'
							aria-hidden='true'
						>
							{/* Sun */}
							<motion.circle
								cx='350'
								cy='115'
								r='48'
								fill='#B7B99A'
								fillOpacity='0.45'
								initial={{ scale: 0.5, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{ duration: 1.2, delay: 0.3, ease }}
							/>

							<motion.circle
								cx='350'
								cy='115'
								r='66'
								stroke='#68765A'
								strokeOpacity='0.2'
								strokeWidth='1'
								initial={{ scale: 0.8, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{ duration: 1.3, delay: 0.4, ease }}
							/>

							{/* Distant hills */}
							<motion.path
								d='M20 290C100 225 158 235 225 275C292 315 355 210 500 245V460H20V290Z'
								fill='#A7AD91'
								fillOpacity='0.3'
								initial={{ pathLength: 0, opacity: 0 }}
								animate={{ pathLength: 1, opacity: 1 }}
								transition={{ duration: 1.8, ease }}
							/>

							<motion.path
								d='M20 330C110 275 175 290 250 325C325 360 400 270 500 295V460H20V330Z'
								fill='#7D896C'
								fillOpacity='0.35'
								initial={{ pathLength: 0, opacity: 0 }}
								animate={{ pathLength: 1, opacity: 1 }}
								transition={{ duration: 1.8, delay: 0.2, ease }}
							/>

							{/* Foreground landscape */}
							<motion.path
								d='M20 375C115 340 180 370 250 385C330 402 405 350 500 365V460H20V375Z'
								fill='#68765A'
								fillOpacity='0.3'
								initial={{ pathLength: 0, opacity: 0 }}
								animate={{ pathLength: 1, opacity: 1 }}
								transition={{
									duration: 1.8,
									delay: 0.35,
									ease,
								}}
							/>

							{/* Resort architecture */}
							<motion.g
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, y: 18 }
								}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 1, delay: 0.65, ease }}
								stroke='#394B38'
								strokeWidth='1.5'
								strokeLinejoin='round'
							>
								<path d='M185 330V265L260 220L335 265V330' />
								<path
									d='M170 265H350L260 210L170 265Z'
									fill='#D7D0B9'
								/>
								<path d='M205 330V280H245V330' />
								<path d='M275 280H315V330' />
								<path d='M205 280L225 264L245 280' />
								<path d='M275 280L295 264L315 280' />
								<path d='M260 220V330' strokeOpacity='0.45' />
								<path d='M185 330H335' />
							</motion.g>

							{/* Trees */}
							<motion.g
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, y: 15 }
								}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									duration: 0.9,
									delay: 0.85,
									ease,
								}}
								stroke='#526548'
								strokeWidth='1.5'
								strokeLinecap='round'
								strokeLinejoin='round'
							>
								<path d='M95 355V280' />
								<path
									d='M95 280C62 288 65 245 95 235C125 245 128 288 95 280Z'
									fill='#7D896C'
								/>
								<path
									d='M95 300C65 308 70 275 95 267C120 275 125 308 95 300Z'
									fill='#899477'
								/>

								<path d='M410 360V270' />
								<path
									d='M410 270C375 278 380 230 410 220C440 230 445 278 410 270Z'
									fill='#7D896C'
								/>
								<path
									d='M410 300C380 308 385 275 410 267C435 275 440 308 410 300Z'
									fill='#899477'
								/>

								<path d='M455 365V315' />
								<path
									d='M455 315C432 320 435 290 455 283C475 290 478 320 455 315Z'
									fill='#9AA185'
								/>
							</motion.g>

							{/* Subtle flowing land contours */}
							<motion.g
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 1.2, delay: 1 }}
								stroke='#526548'
								strokeOpacity='0.35'
								strokeWidth='1'
							>
								<path d='M30 405C125 375 180 405 250 415C330 430 410 390 490 400' />
								<path d='M45 425C130 400 185 425 250 435C330 448 410 415 475 420' />
							</motion.g>
						</svg>

						{/* Floating botanical detail */}
						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -9, 0], rotate: [0, 4, 0] }
							}
							transition={{
								duration: 6,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute right-[7%] top-[8%] text-primary/55'
						>
							<svg
								viewBox='0 0 64 64'
								className='h-12 w-12'
								fill='none'
							>
								<path
									d='M12 52C15 29 30 12 53 10C51 33 35 48 12 52Z'
									stroke='currentColor'
									strokeWidth='1.2'
								/>
								<path
									d='M12 52L43 21M25 39L24 25M34 30L47 31'
									stroke='currentColor'
									strokeWidth='1'
								/>
							</svg>
						</motion.div>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default SustainabilityHero;
