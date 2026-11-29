'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import { Link } from '@/i18n/navigation';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersNewDevelopment = () => {
	const t = useTranslations('HotelOwners.newDevelopment');
    const button = useTranslations('Buttons');
	const reduceMotion = useReducedMotion();

	return (
		<section className='relative isolate overflow-hidden bg-shell py-20 text-primary sm:py-24 lg:py-32'>
			{/* Blueprint-inspired background */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#574632_1px,transparent_1px),linear-gradient(to_bottom,#574632_1px,transparent_1px)] [background-size:64px_64px]'
			/>

			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-32 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-primary/[0.07]'
			/>

			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-12 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-primary/[0.07]'
			/>

			<Wrapper>
				<div className='grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16'>
					{/* Text content */}
					<motion.div
						initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.85, ease }}
						className='relative z-10'
					>
						<div className='mb-7 flex items-center gap-3'>
							<span className='h-px w-9 bg-primary/50' />
						</div>

						<h2 className='max-w-xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.8rem]'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
							{t('description')}
						</p>

						{/* CTA */}
						<Link
							href='/join-franchise'
							className='mt-6 group inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-transparent px-6 py-3 text-center text-xs uppercase tracking-[0.15em] text-primary transition-all duration-500 hover:bg-primary hover:text-shell sm:px-8 sm:text-sm'
						>
							<span>{button('apply-now')}</span>

							<span className='transition-transform duration-300 group-hover:translate-x-1'>
								→
							</span>
						</Link>
					</motion.div>

					{/* Architectural resort illustration */}
					<motion.div
						initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1, ease }}
						className='relative flex min-h-[320px] items-center justify-center sm:min-h-[450px] lg:min-h-[500px]'
					>
						{/* Circular architectural guides */}
						<div className='absolute h-[280px] w-[280px] rounded-full border border-primary/10 sm:h-[390px] sm:w-[390px]' />
						<div className='absolute h-[220px] w-[220px] rounded-full border border-primary/10 sm:h-[310px] sm:w-[310px]' />

						{/* Animated orbit */}
						<motion.div
							animate={reduceMotion ? undefined : { rotate: 360 }}
							transition={{
								duration: 60,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute h-[280px] w-[280px] sm:h-[390px] sm:w-[390px]'
						>
							<span className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#A88B67]' />
							<span className='absolute bottom-[17%] right-[8%] h-2 w-2 rounded-full bg-primary/40' />
						</motion.div>

						{/* Resort building */}
						<svg
							viewBox='0 0 620 460'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
							className='relative z-10 w-full max-w-[620px]'
							aria-hidden='true'
						>
							<defs>
								<linearGradient
									id='resortBuilding'
									x1='310'
									y1='70'
									x2='310'
									y2='420'
								>
									<stop offset='0' stopColor='#B8A386' />
									<stop offset='1' stopColor='#817158' />
								</linearGradient>
							</defs>

							{/* Ground plane */}
							<motion.path
								d='M25 390H595'
								stroke='#76664F'
								strokeOpacity='0.4'
								strokeWidth='1.5'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.4, ease }}
							/>

							{/* Rear resort wing */}
							<motion.path
								d='M365 155H530V390H365V155Z'
								fill='#B8A386'
								fillOpacity='0.2'
								stroke='#76664F'
								strokeWidth='1.5'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.5, delay: 0.2, ease }}
							/>

							{/* Main building */}
							<motion.path
								d='M90 190L280 65L470 190V390H90V190Z'
								fill='url(#resortBuilding)'
								fillOpacity='0.22'
								stroke='#76664F'
								strokeWidth='2'
								strokeLinejoin='round'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 1.8,
									delay: 0.15,
									ease,
								}}
							/>

							{/* Roof */}
							<motion.path
								d='M65 195L280 48L495 195'
								stroke='#76664F'
								strokeWidth='2.5'
								strokeLinejoin='round'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.2, delay: 0.3, ease }}
							/>

							{/* Horizontal architectural lines */}
							{[220, 295, 365].map((y) => (
								<motion.path
									key={y}
									d={`M90 ${y}H470`}
									stroke='#76664F'
									strokeOpacity='0.35'
									initial={{ pathLength: 0 }}
									whileInView={{ pathLength: 1 }}
									viewport={{ once: true }}
									transition={{
										duration: 1,
										delay: 0.5,
										ease,
									}}
								/>
							))}

							{/* Windows */}
							{[0, 1, 2, 3].map((i) => (
								<motion.rect
									key={i}
									x={120 + i * 85}
									y='225'
									width='48'
									height='55'
									fill='#A88B67'
									fillOpacity='0.16'
									stroke='#76664F'
									strokeOpacity='0.65'
									initial={{ opacity: 0, y: 12 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.8,
										delay: 0.7 + i * 0.1,
										ease,
									}}
								/>
							))}

							{/* Central entrance */}
							<motion.path
								d='M235 390V310C235 283 255 263 280 263C305 263 325 283 325 310V390'
								fill='#76664F'
								fillOpacity='0.18'
								stroke='#76664F'
								strokeOpacity='0.65'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.2, delay: 0.7, ease }}
							/>

							{/* Resort terrace */}
							<motion.path
								d='M70 195H490M80 205H480'
								stroke='#76664F'
								strokeOpacity='0.55'
								strokeWidth='1.5'
								initial={{ pathLength: 0 }}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.2, delay: 0.6, ease }}
							/>

							{/* Landscape */}
							<path
								d='M25 390C110 370 155 395 235 380C330 360 405 385 485 368C530 358 565 368 595 355V430H25V390Z'
								fill='#8C9277'
								fillOpacity='0.28'
							/>

							{/* Palm trees */}
							<g
								stroke='#6F765E'
								strokeWidth='1.8'
								strokeOpacity='0.7'
							>
								<path d='M535 390C535 345 532 315 520 286' />
								<path d='M520 286C500 267 482 269 470 278C489 279 506 284 520 286Z' />
								<path d='M520 286C532 260 551 250 568 255C550 265 534 277 520 286Z' />
								<path d='M520 286C509 260 511 242 524 228C523 252 521 270 520 286Z' />
								<path d='M520 286C542 280 560 285 571 297C550 293 535 289 520 286Z' />
							</g>

							<g
								stroke='#6F765E'
								strokeWidth='1.8'
								strokeOpacity='0.65'
							>
								<path d='M68 390C68 357 70 335 80 312' />
								<path d='M80 312C62 297 47 300 36 308C53 309 68 311 80 312Z' />
								<path d='M80 312C91 289 108 281 124 286C106 296 92 305 80 312Z' />
								<path d='M80 312C73 289 76 273 88 261C86 282 83 299 80 312Z' />
							</g>
						</svg>

						{/* Small decorative points */}
						<motion.span
							animate={
								reduceMotion ? undefined : { y: [0, -8, 0] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute right-[8%] top-[22%] h-2 w-2 rounded-full bg-[#A88B67]'
						/>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersNewDevelopment;
