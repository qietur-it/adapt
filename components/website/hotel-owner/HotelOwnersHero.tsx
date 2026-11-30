'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersHero = () => {
	const t = useTranslations('HotelOwners.hero');
	const reduceMotion = useReducedMotion();

	return (
		<section className='relative isolate flex min-h-[35svh] flex-col justify-end overflow-hidden bg-shell text-primary sm:min-h-[40svh]'>
			{/* Architectural background details */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0'
			>
				<div className='absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#574632_1px,transparent_1px),linear-gradient(to_bottom,#574632_1px,transparent_1px)] [background-size:64px_64px]' />

				<div className='absolute -right-20 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full border border-primary/[0.08] sm:right-[5%] sm:h-[38rem] sm:w-[38rem]' />

				<div className='absolute -right-4 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-primary/[0.08] sm:right-[10%] sm:h-[30rem] sm:w-[30rem]' />
			</div>

			{/* Resort architecture illustration */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden sm:block lg:w-[55%]'
			>
				{/* Warm ambient light */}
				<motion.div
					initial={{ opacity: 0, scale: 0.85 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1.5, ease }}
					className='absolute right-[20%] top-[8%] h-52 w-52 rounded-full bg-[#C6AD88]/20 blur-3xl'
				/>

				{/* Sun */}
				<motion.div
					initial={{ opacity: 0, scale: 0.7 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1.2, delay: 0.2, ease }}
					className='absolute right-[24%] top-[17%] h-20 w-20 rounded-full border border-[#A88B67]/35 bg-[#C6AD88]/25 sm:h-28 sm:w-28'
				/>

				{/* Architectural silhouette */}
				<motion.svg
					viewBox='0 0 700 520'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
					className='absolute bottom-0 right-[-3%] h-[95%] w-full max-w-[760px]'
					initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.2, delay: 0.15, ease }}
				>
					{/* Rear building */}
					<path
						d='M320 185H565V520H320V185Z'
						fill='#B9A58A'
						fillOpacity='0.25'
						stroke='#77654E'
						strokeOpacity='0.35'
					/>
					<path
						d='M344 210H540V520H344V210Z'
						stroke='#77654E'
						strokeOpacity='0.25'
					/>

					{/* Roofline */}
					<path
						d='M300 185H584'
						stroke='#77654E'
						strokeWidth='2'
						strokeOpacity='0.55'
					/>

					{/* Windows */}
					{[0, 1, 2].map((i) => (
						<g key={i}>
							<rect
								x={360 + i * 58}
								y='242'
								width='34'
								height='76'
								fill='#A88B67'
								fillOpacity='0.18'
								stroke='#77654E'
								strokeOpacity='0.4'
							/>
							<path
								d={`M${377 + i * 58} 242V318`}
								stroke='#77654E'
								strokeOpacity='0.3'
							/>
						</g>
					))}

					{/* Foreground resort wing */}
					<path
						d='M115 260H390V520H115V260Z'
						fill='#D0BEA4'
						fillOpacity='0.42'
						stroke='#77654E'
						strokeOpacity='0.55'
					/>

					{/* Deep entrance */}
					<path
						d='M220 520V345C220 305 247 278 282 278C317 278 344 305 344 345V520'
						fill='#77654E'
						fillOpacity='0.16'
						stroke='#77654E'
						strokeOpacity='0.5'
					/>

					<path
						d='M238 520V348C238 320 257 300 282 300C307 300 326 320 326 348V520'
						stroke='#77654E'
						strokeOpacity='0.35'
					/>

					{/* Terrace lines */}
					<path
						d='M90 260H415M90 270H415'
						stroke='#77654E'
						strokeOpacity='0.45'
					/>

					{/* Balconies */}
					{[0, 1].map((i) => (
						<g key={i}>
							<path
								d={`M145 ${300 + i * 88}H195`}
								stroke='#77654E'
								strokeOpacity='0.45'
								strokeWidth='2'
							/>
							<path
								d={`M150 ${300 + i * 88}V340`}
								stroke='#77654E'
								strokeOpacity='0.3'
							/>
						</g>
					))}

					{/* Landscape */}
					<path
						d='M0 450C120 410 180 450 270 432C370 410 440 438 520 415C600 392 650 415 700 398V520H0V450Z'
						fill='#8C9277'
						fillOpacity='0.32'
					/>

					{/* Palm-inspired landscape details */}
					<g stroke='#6F765E' strokeOpacity='0.65' strokeWidth='2'>
						<path d='M510 445C510 395 508 365 498 330' />
						<path d='M498 330C474 308 454 310 442 317C461 321 478 329 498 330Z' />
						<path d='M498 330C510 303 533 291 552 296C531 305 516 318 498 330Z' />
						<path d='M498 330C485 300 485 282 496 265C500 290 500 311 498 330Z' />
						<path d='M498 330C522 322 543 327 556 340C533 337 515 333 498 330Z' />
					</g>

					<g stroke='#6F765E' strokeOpacity='0.55' strokeWidth='2'>
						<path d='M70 470C72 425 79 405 92 384' />
						<path d='M92 384C70 367 52 370 41 380C60 379 75 383 92 384Z' />
						<path d='M92 384C103 359 122 350 139 355C120 365 105 375 92 384Z' />
						<path d='M92 384C83 357 86 341 99 326C97 350 94 367 92 384Z' />
					</g>
				</motion.svg>

				{/* Small architectural annotation */}
				<div className='absolute bottom-8 right-[8%] hidden items-center gap-3 lg:flex'>
					<span className='h-px w-8 bg-primary/35' />
					<span className='text-[9px] uppercase tracking-[0.22em] text-primary/45'>
						{t('visualLabel')}
					</span>
				</div>
			</div>

			{/* Hero content */}
			<Wrapper className='relative z-10 mt-auto w-full pb-12 pt-32 sm:pb-14 sm:pt-36 lg:pb-16'>
				<motion.div
					initial='hidden'
					animate='visible'
					className='max-w-2xl'
				>
					<motion.div
						variants={{
							hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
							visible: {
								opacity: 1,
								y: 0,
								transition: { duration: 0.8, ease },
							},
						}}
						className='mb-6 flex items-center gap-3'
					>
						<span className='h-px w-1/3 bg-primary/50' />
					</motion.div>

					<motion.h1
						variants={{
							hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
							visible: {
								opacity: 1,
								y: 0,
								transition: { duration: 0.9, delay: 0.1, ease },
							},
						}}
						className='max-w-xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]'
					>
						{t('title')}
					</motion.h1>

					<motion.p
						variants={{
							hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
							visible: {
								opacity: 1,
								y: 0,
								transition: { duration: 0.9, delay: 0.2, ease },
							},
						}}
						className='mt-5 max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'
					>
						{t('description')}
					</motion.p>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersHero;
