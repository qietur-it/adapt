'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const GovernmentAfricaReach = () => {
	const t = useTranslations('Government.africaReach');
	const reduceMotion = useReducedMotion();

	const principles = [
		{
			key: 'localContext',
			symbol: '⌖',
		},
		{
			key: 'flexibleModels',
			symbol: '◇',
		},
		{
			key: 'sharedAmbition',
			symbol: '↗',
		},
	] as const;

	return (
		<section className='relative isolate overflow-hidden bg-linen py-20 text-primary sm:py-24 lg:py-32'>
			{/* Subtle background texture */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-40 top-20 h-[32rem] w-[32rem] rounded-full border border-primary/[0.06]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-24 top-36 h-[20rem] w-[20rem] rounded-full border border-primary/[0.06]'
			/>

			<Wrapper>
				{/* Editorial heading */}
				<div className='grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20'>
					<motion.div
						initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
					>
						<div className='mb-7 flex items-center gap-3'>
							<span className='h-px w-9 bg-primary/50' />
							<span className='text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55'>
								{t('eyebrow')}
							</span>
						</div>

						<h2 className='max-w-2xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]'>
							{t('title')}
						</h2>
					</motion.div>

					<motion.p
						initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, delay: 0.12, ease }}
						className='max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8 lg:justify-self-end'
					>
						{t('description')}
					</motion.p>
				</div>

				{/* Africa-inspired visual and partnership principles */}
				<div className='mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-[1fr_0.9fr] lg:gap-20'>
					{/* Abstract continental visual */}
					<motion.div
						initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1, ease }}
						className='relative flex min-h-[340px] items-center justify-center overflow-hidden sm:min-h-[440px]'
					>
						{/* Orbital rings */}
						<div className='absolute h-[290px] w-[290px] rounded-full border border-primary/10 sm:h-[380px] sm:w-[380px]' />
						<div className='absolute h-[230px] w-[230px] rounded-full border border-primary/10 sm:h-[310px] sm:w-[310px]' />
						<div className='absolute h-[170px] w-[170px] rounded-full border border-primary/10 sm:h-[240px] sm:w-[240px]' />

						{/* Rotating orbit */}
						<motion.div
							animate={reduceMotion ? undefined : { rotate: 360 }}
							transition={{
								duration: 55,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute h-[290px] w-[290px] sm:h-[380px] sm:w-[380px]'
						>
							<span className='absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#A88B67]' />
							<span className='absolute bottom-[17%] right-[10%] h-2 w-2 rounded-full bg-primary/45' />
						</motion.div>

						{/* Africa silhouette (plotted from real coastline coordinates) */}
						<div className='relative z-10 w-[200px] sm:w-[270px]'>
							<svg
								viewBox='-4 -4 308 324'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
								className='h-auto w-full overflow-visible'
								aria-label={t('mapAlt')}
								role='img'
							>
								<defs>
									<linearGradient
										id='africaGradient'
										x1='20'
										y1='0'
										x2='280'
										y2='316'
										gradientUnits='userSpaceOnUse'
									>
										<stop offset='0' stopColor='#A88B67' />
										<stop offset='1' stopColor='#66523D' />
									</linearGradient>

									<clipPath id='africaClip'>
										<path d='M49.9 6.9 L62.8 9.5 L72.7 6.9 L88.2 2.6 L108.8 1.7 L117.4 0.4 L119.5 2.1 L122.5 1.3 L120.8 6.9 L121.6 11.6 L118.6 15 L131.9 19.4 L140 21.5 L146.5 26.6 L159 29.7 L161.7 22.8 L165 20.2 L170.6 19.4 L178.3 22.8 L183.5 24.9 L192 26 L203.8 26.6 L208.5 25.3 L214 26.2 L220.6 27 L225.3 33.9 L222.4 41.7 L220 36 L215.5 31.5 L216.5 38.5 L220.5 43.9 L221 46 L225 52.9 L227.7 58 L233.7 66.2 L235 76.5 L245 93.7 L258.7 104.9 L260.4 107 L260.4 111 L268.5 116.2 L286.5 112.3 L295.6 110.1 L294.3 116.2 L289.2 126.5 L283.6 137.7 L269.8 152.3 L257.8 162.6 L251 170.8 L245.8 178.3 L243.2 182.8 L244 190.1 L249.2 205.6 L249.2 216.6 L250 223.2 L246.6 230.5 L233.7 237.8 L224.9 246 L226.4 251.2 L227.7 263.7 L215.2 272.6 L208.5 289.5 L195.2 302.8 L185.3 307.1 L161.2 310.6 L154.8 308.7 L154.4 306.8 L152 303 L147.7 286.9 L145.8 284 L140.2 275.4 L137.4 259.5 L134.8 254.8 L126.7 240.2 L127.3 226.4 L132.7 215.2 L131.9 198.9 L128 186.8 L126.1 181.7 L112.5 163.4 L115.5 159.1 L117.4 152.9 L117.8 148.4 L117 143.7 L111 140.2 L101 142.4 L89.8 133.3 L74.7 137.2 L66.5 140.4 L58 138 L42.1 141.9 L28.8 133.7 L18.5 124.3 L16.3 120 L8.2 109.9 L0 97.7 L4.3 92.1 L2.2 71 L6.7 59 L18.5 44.4 L19.8 40.7 L34 30 L33.2 25.3 L42.6 16.3 L46 14.6 L48.8 9.4 Z' />
									</clipPath>
								</defs>

								{/* Mainland */}
								<path
									d='M49.9 6.9 L62.8 9.5 L72.7 6.9 L88.2 2.6 L108.8 1.7 L117.4 0.4 L119.5 2.1 L122.5 1.3 L120.8 6.9 L121.6 11.6 L118.6 15 L131.9 19.4 L140 21.5 L146.5 26.6 L159 29.7 L161.7 22.8 L165 20.2 L170.6 19.4 L178.3 22.8 L183.5 24.9 L192 26 L203.8 26.6 L208.5 25.3 L214 26.2 L220.6 27 L225.3 33.9 L222.4 41.7 L220 36 L215.5 31.5 L216.5 38.5 L220.5 43.9 L221 46 L225 52.9 L227.7 58 L233.7 66.2 L235 76.5 L245 93.7 L258.7 104.9 L260.4 107 L260.4 111 L268.5 116.2 L286.5 112.3 L295.6 110.1 L294.3 116.2 L289.2 126.5 L283.6 137.7 L269.8 152.3 L257.8 162.6 L251 170.8 L245.8 178.3 L243.2 182.8 L244 190.1 L249.2 205.6 L249.2 216.6 L250 223.2 L246.6 230.5 L233.7 237.8 L224.9 246 L226.4 251.2 L227.7 263.7 L215.2 272.6 L208.5 289.5 L195.2 302.8 L185.3 307.1 L161.2 310.6 L154.8 308.7 L154.4 306.8 L152 303 L147.7 286.9 L145.8 284 L140.2 275.4 L137.4 259.5 L134.8 254.8 L126.7 240.2 L127.3 226.4 L132.7 215.2 L131.9 198.9 L128 186.8 L126.1 181.7 L112.5 163.4 L115.5 159.1 L117.4 152.9 L117.8 148.4 L117 143.7 L111 140.2 L101 142.4 L89.8 133.3 L74.7 137.2 L66.5 140.4 L58 138 L42.1 141.9 L28.8 133.7 L18.5 124.3 L16.3 120 L8.2 109.9 L0 97.7 L4.3 92.1 L2.2 71 L6.7 59 L18.5 44.4 L19.8 40.7 L34 30 L33.2 25.3 L42.6 16.3 L46 14.6 L48.8 9.4 Z'
									fill='url(#africaGradient)'
									fillOpacity='0.92'
									stroke='#66523D'
									strokeWidth='1.2'
									strokeLinejoin='round'
								/>

								{/* Madagascar */}
								<path
									d='M287.2 213.7 L291.1 222.3 L289.4 227 L287.7 238.9 L283 252 L280.8 258.9 L277.4 268.4 L269.4 271 L263.2 261.3 L261.5 254.4 L265.8 248.2 L264.5 239.3 L274.4 229.3 L282.5 219.4 Z'
									fill='#A88B67'
									fillOpacity='0.85'
									stroke='#66523D'
									strokeWidth='1.2'
									strokeLinejoin='round'
								/>

								{/* Equator and tropics, clipped to the continent */}
								<g clipPath='url(#africaClip)'>
									<path
										d='M0 60.2 H300 M0 160.8 H300 M0 261.3 H300'
										stroke='#F4EFE5'
										strokeOpacity='0.3'
										strokeWidth='1'
										strokeDasharray='2 4'
									/>
								</g>

								{/* Connection points: Lagos, Cairo, Nairobi, Johannesburg */}
								<path
									d='M90 134 L210 32 L233 166 L196 274'
									stroke='#F4EFE5'
									strokeOpacity='0.65'
									strokeWidth='1.2'
									strokeDasharray='4 5'
								/>
								<circle cx='90' cy='134' r='4' fill='#F4EFE5' />
								<circle cx='210' cy='32' r='4' fill='#F4EFE5' />
								<circle
									cx='233'
									cy='166'
									r='4'
									fill='#F4EFE5'
								/>
								<circle
									cx='196'
									cy='274'
									r='4'
									fill='#F4EFE5'
								/>
							</svg>
						</div>

						{/* Floating labels */}
						<div className='absolute left-0 top-[20%] hidden sm:block'>
							<span className='text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								{t('mapLabels.north')}
							</span>
						</div>

						<div className='absolute bottom-[15%] right-0 hidden sm:block'>
							<span className='text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								{t('mapLabels.south')}
							</span>
						</div>

						<div className='absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.24em] text-primary/45'>
							{t('mapCaption')}
						</div>
					</motion.div>

					{/* Partnership principles */}
					<div className='relative'>
						<div className='mb-8 max-w-md'>
							<span className='text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/45'>
								{t('principlesLabel')}
							</span>
							<p className='mt-4 font-display text-2xl leading-snug sm:text-3xl'>
								{t('principlesIntro')}
							</p>
						</div>

						<div className='border-t border-primary/15'>
							{principles.map((item) => (
								<motion.div
									key={item.key}
									initial={{
										opacity: 0,
										x: reduceMotion ? 0 : 22,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{ duration: 0.7, ease }}
									className='group grid grid-cols-[42px_1fr] gap-5 border-b border-primary/15 py-7 sm:grid-cols-[50px_1fr] sm:gap-6'
								>
									<span className='flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-lg text-primary/60 transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-shell sm:h-12 sm:w-12'>
										{item.symbol}
									</span>

									<div>
										<h3 className='font-display text-xl leading-tight sm:text-2xl'>
											{t(`principles.${item.key}.title`)}
										</h3>
										<p className='mt-3 max-w-md text-sm leading-7 text-primary/60'>
											{t(
												`principles.${item.key}.description`,
											)}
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

export default GovernmentAfricaReach;
