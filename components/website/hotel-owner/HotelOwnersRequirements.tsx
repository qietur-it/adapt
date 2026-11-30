'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import { Link } from '@/i18n/navigation';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersRequirements = () => {
	const t = useTranslations('HotelOwners.requirements');
    const button = useTranslations('Buttons');
	const shouldReduceMotion = useReducedMotion();

	const reveal = {
		hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 32 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease },
		},
	};

	return (
		<section className='relative overflow-hidden bg-linen py-24 sm:py-32 lg:py-36'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'>
					{/* Text */}
					<motion.div
						variants={reveal}
						initial='hidden'
						whileInView='visible'
						viewport={{ once: true, amount: 0.3 }}
						className='relative z-10 max-w-xl'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.12] tracking-tight text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/65 sm:text-lg sm:leading-9'>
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

					{/* Abstract property-fit illustration */}
					<motion.div
						initial={{
							opacity: 0,
							scale: shouldReduceMotion ? 1 : 0.94,
						}}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1.1, ease }}
						className='relative mx-auto aspect-[1.1/1] w-full max-w-[620px]'
					>
						{/* Large background disc */}
						<div className='absolute inset-[7%] rounded-full bg-[#e8e1d5]' />

						{/* Outer orbital rings */}
						<motion.div
							animate={
								shouldReduceMotion ? undefined : { rotate: 360 }
							}
							transition={{
								duration: 70,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute inset-[2%] rounded-full border border-primary/15'
						>
							<span className='absolute left-[19%] top-[7%] h-3 w-3 rounded-full bg-primary/50' />
							<span className='absolute bottom-[16%] right-[5%] h-2 w-2 rounded-full bg-primary/30' />
						</motion.div>

						<div className='absolute inset-[15%] rounded-full border border-primary/20' />
						<div className='absolute inset-[25%] rounded-full border border-primary/15' />

						{/* Central landscape form */}
						<div className='absolute inset-[19%] overflow-hidden rounded-full bg-[#d4c9b7]'>
							<svg
								viewBox='0 0 420 420'
								className='h-full w-full'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
								aria-hidden='true'
							>
								<circle
									cx='210'
									cy='210'
									r='210'
									fill='#D4C9B7'
								/>

								<circle
									cx='290'
									cy='115'
									r='43'
									fill='#F0E9DC'
								/>

								<path
									d='M0 260C65 216 116 222 174 249C233 276 278 255 420 192V420H0V260Z'
									fill='#B9AA94'
								/>

								<path
									d='M0 310C89 263 147 285 218 311C288 336 349 296 420 268V420H0V310Z'
									fill='#8E927B'
								/>

								<path
									d='M0 359C82 326 145 345 208 362C283 383 352 345 420 327V420H0V359Z'
									fill='#68765F'
								/>

								{/* Resort architecture */}
								<path
									d='M112 242L210 177L308 242V315H112V242Z'
									fill='#F0E9DC'
								/>
								<path
									d='M95 244L210 166L325 244'
									stroke='#6D705B'
									strokeWidth='9'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
								<path
									d='M145 315V257C145 242 157 230 172 230H248C263 230 275 242 275 257V315'
									fill='#B5A58F'
								/>
								<path
									d='M184 315V269C184 255 195 244 210 244C225 244 236 255 236 269V315'
									fill='#68765F'
								/>

								{/* Windows */}
								<path
									d='M128 259H158V287H128V259Z'
									fill='#8E927B'
								/>
								<path
									d='M262 259H292V287H262V259Z'
									fill='#8E927B'
								/>

								{/* Landscape trees */}
								<path
									d='M63 315V260'
									stroke='#59634E'
									strokeWidth='6'
									strokeLinecap='round'
								/>
								<path
									d='M63 221C42 239 39 267 63 279C87 267 84 239 63 221Z'
									fill='#68765F'
								/>
								<path
									d='M352 326V271'
									stroke='#59634E'
									strokeWidth='6'
									strokeLinecap='round'
								/>
								<path
									d='M352 231C331 249 328 277 352 289C376 277 373 249 352 231Z'
									fill='#68765F'
								/>
							</svg>
						</div>

						{/* Floating abstract markers */}
						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -9, 0] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute right-[5%] top-[22%] h-16 w-16 rounded-full border border-primary/20 bg-shell/80 backdrop-blur-sm sm:h-20 sm:w-20'
						>
							<div className='absolute inset-[25%] rounded-full border border-primary/40' />
							<div className='absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary' />
						</motion.div>

						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 10, 0] }
							}
							transition={{
								duration: 6,
								repeat: Infinity,
								ease: 'easeInOut',
								delay: 0.5,
							}}
							className='absolute bottom-[13%] left-[3%] flex h-14 w-14 items-center justify-center rounded-full bg-primary sm:h-[4.5rem] sm:w-[4.5rem]'
						>
							<svg
								viewBox='0 0 24 24'
								className='h-6 w-6 text-shell'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.2'
								aria-hidden='true'
							>
								<path d='M12 3V21M3 12H21' />
								<circle cx='12' cy='12' r='8' />
							</svg>
						</motion.div>

						{/* Fine architectural guide lines */}
						<div className='absolute left-[2%] top-1/2 h-px w-[16%] bg-primary/20' />
						<div className='absolute right-[1%] top-[64%] h-px w-[13%] bg-primary/20' />
						<div className='absolute bottom-[5%] left-1/2 h-[12%] w-px bg-primary/20' />
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersRequirements;
