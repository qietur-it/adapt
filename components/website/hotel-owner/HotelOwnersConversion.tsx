'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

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
					{/* Architectural visual */}
					<motion.div
						initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1, ease }}
						className='relative min-h-[330px] overflow-hidden bg-[#DCD1BF] sm:min-h-[460px]'
					>
						{/* Subtle grid */}
						<div
							aria-hidden='true'
							className='absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#574632_1px,transparent_1px),linear-gradient(to_bottom,#574632_1px,transparent_1px)] [background-size:48px_48px]'
						/>

						{/* Sunlight */}
						<div
							aria-hidden='true'
							className='absolute -right-10 -top-16 h-64 w-64 rounded-full bg-[#F4EBDD]/70 blur-3xl'
						/>

						{/* Before and after architecture */}
						<div className='absolute inset-x-5 bottom-0 top-12 flex items-end justify-center sm:inset-x-10'>
							{/* Existing property */}
							<div className='absolute bottom-0 left-0 z-10 w-[52%]'>
								<span className='mb-3 inline-block text-[9px] font-semibold uppercase tracking-[0.2em] text-primary/50'>
									{t('visual.existingLabel')}
								</span>

								<svg
									viewBox='0 0 300 290'
									className='h-auto w-full'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'
								>
									<path
										d='M18 115L145 36L275 115V290H18V115Z'
										fill='#A99B85'
										stroke='#76664F'
										strokeWidth='2'
									/>
									<path
										d='M0 116L145 25L292 116'
										stroke='#76664F'
										strokeWidth='5'
										strokeLinejoin='round'
									/>
									<path
										d='M50 143H105V207H50V143Z'
										fill='#E9E0D1'
										fillOpacity='0.6'
										stroke='#76664F'
									/>
									<path
										d='M180 143H235V207H180V143Z'
										fill='#E9E0D1'
										fillOpacity='0.6'
										stroke='#76664F'
									/>
									<path
										d='M118 290V190H172V290'
										fill='#76664F'
										fillOpacity='0.35'
										stroke='#76664F'
									/>
									<path
										d='M18 225H275'
										stroke='#76664F'
										strokeOpacity='0.4'
									/>
								</svg>
							</div>

							{/* Adapt property */}
							<motion.div
								initial={{
									opacity: 0,
									y: reduceMotion ? 0 : 25,
								}}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 1, delay: 0.25, ease }}
								className='absolute bottom-0 right-0 z-20 w-[57%]'
							>
								<span className='mb-3 inline-block text-[9px] font-semibold uppercase tracking-[0.2em] text-primary/65'>
									{t('visual.adaptLabel')}
								</span>

								<svg
									viewBox='0 0 340 340'
									className='h-auto w-full drop-shadow-xl'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'
								>
									<path
										d='M18 120L170 22L322 120V340H18V120Z'
										fill='#766B57'
										stroke='#514738'
										strokeWidth='2'
									/>
									<path
										d='M0 120L170 8L340 120'
										stroke='#514738'
										strokeWidth='6'
										strokeLinejoin='round'
									/>
									<path
										d='M42 145H105V220H42V145Z'
										fill='#E9E0D1'
										fillOpacity='0.85'
									/>
									<path
										d='M130 145H210V340H130V145Z'
										fill='#514738'
									/>
									<path
										d='M234 145H297V220H234V145Z'
										fill='#E9E0D1'
										fillOpacity='0.85'
									/>
									<path
										d='M42 145H105M234 145H297'
										stroke='#514738'
										strokeWidth='3'
									/>
									<path
										d='M170 145V340'
										stroke='#E9E0D1'
										strokeOpacity='0.2'
									/>
									<path
										d='M18 235H322'
										stroke='#E9E0D1'
										strokeOpacity='0.3'
									/>
									<path
										d='M0 340H340'
										stroke='#514738'
										strokeWidth='4'
									/>
								</svg>
							</motion.div>
						</div>

						{/* Transformation arrow */}
						<motion.div
							initial={{ opacity: 0, scale: 0.7 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, delay: 0.45, ease }}
							className='absolute left-1/2 top-[42%] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/15 bg-linen text-xl shadow-lg sm:h-14 sm:w-14'
						>
							<span>↗</span>
						</motion.div>

						{/* Bottom visual label */}
						<div className='absolute bottom-4 left-4 z-30 sm:bottom-6 sm:left-6'>
							<span className='bg-linen/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-primary'>
								{t('visual.caption')}
							</span>
						</div>
					</motion.div>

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
