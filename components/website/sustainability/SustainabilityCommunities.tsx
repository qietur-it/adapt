'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const SustainabilityCommunities = () => {
	const t = useTranslations('Sustainability');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const reveal = shouldReduceMotion
		? {}
		: {
				initial: { opacity: 0, y: 28 },
				whileInView: { opacity: 1, y: 0 },
				viewport: { once: true, amount: 0.3 },
				transition: { duration: 0.8, ease },
			};

	return (
		<section className='relative overflow-hidden bg-linen py-24 text-primary sm:py-32 lg:py-40'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24'>
					{/* Community illustration */}
					<motion.div
						{...(shouldReduceMotion
							? {}
							: {
									initial: { opacity: 0, scale: 0.94 },
									whileInView: { opacity: 1, scale: 1 },
									viewport: { once: true, amount: 0.2 },
									transition: { duration: 1, ease },
								})}
						className='relative mx-auto aspect-[1.05/1] w-full max-w-[590px]'
						aria-hidden='true'
					>
						<div className='absolute inset-[7%] rounded-[48%] bg-shell' />
						<div className='absolute inset-[17%] rounded-[48%] border border-primary/10' />

						<svg
							viewBox='0 0 580 550'
							className='absolute inset-0 h-full w-full'
							fill='none'
						>
							{/* Pathways between the resort and community */}
							<motion.path
								d='M290 275C220 225 174 175 112 125'
								stroke='currentColor'
								strokeOpacity='.25'
								strokeWidth='1.5'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.3, delay: 0.2, ease }}
							/>
							<motion.path
								d='M290 275C365 215 412 170 475 120'
								stroke='currentColor'
								strokeOpacity='.25'
								strokeWidth='1.5'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 1.3,
									delay: 0.35,
									ease,
								}}
							/>
							<motion.path
								d='M290 275C205 325 162 375 108 435'
								stroke='currentColor'
								strokeOpacity='.25'
								strokeWidth='1.5'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.3, delay: 0.5, ease }}
							/>
							<motion.path
								d='M290 275C370 330 417 385 474 435'
								stroke='currentColor'
								strokeOpacity='.25'
								strokeWidth='1.5'
								strokeDasharray='5 7'
								initial={
									shouldReduceMotion
										? false
										: { pathLength: 0 }
								}
								whileInView={{ pathLength: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 1.3,
									delay: 0.65,
									ease,
								}}
							/>

							<circle
								cx='112'
								cy='125'
								r='4'
								fill='currentColor'
								fillOpacity='.4'
							/>
							<circle
								cx='475'
								cy='120'
								r='4'
								fill='currentColor'
								fillOpacity='.4'
							/>
							<circle
								cx='108'
								cy='435'
								r='4'
								fill='currentColor'
								fillOpacity='.4'
							/>
							<circle
								cx='474'
								cy='435'
								r='4'
								fill='currentColor'
								fillOpacity='.4'
							/>
						</svg>

						{/* Central meeting point */}
						<div className='absolute left-1/2 top-1/2 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary shadow-[0_20px_60px_rgba(35,55,43,0.16)]'>
							<svg
								viewBox='0 0 160 160'
								className='h-[70%] w-[70%]'
								fill='none'
							>
								<path
									d='M28 88L80 43L132 88V126H28V88Z'
									stroke='#E9E4D9'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M57 126V91H103V126M15 88L80 31L145 88'
									stroke='#E9E4D9'
									strokeWidth='2'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
								<path
									d='M80 31V17M72 23C72 16 80 11 80 11C80 11 88 16 88 23'
									stroke='#AFC09F'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</div>

						{/* Community gathering */}
						<motion.div
							className='absolute left-[5%] top-[7%] flex h-[28%] w-[28%] items-center justify-center rounded-full border border-primary/10 bg-[#E7E2D6] shadow-sm'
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
								viewBox='0 0 120 120'
								className='h-[72%] w-[72%]'
								fill='none'
							>
								<circle cx='60' cy='35' r='12' fill='#829477' />
								<circle cx='33' cy='46' r='9' fill='#B78F69' />
								<circle cx='87' cy='46' r='9' fill='#B78F69' />
								<path
									d='M37 91C37 68 47 56 60 56C73 56 83 68 83 91'
									stroke='#829477'
									strokeWidth='8'
									strokeLinecap='round'
								/>
								<path
									d='M15 91C15 73 22 63 33 63C41 63 46 68 49 76M105 91C105 73 98 63 87 63C79 63 74 68 71 76'
									stroke='#B78F69'
									strokeWidth='7'
									strokeLinecap='round'
								/>
							</svg>
						</motion.div>

						{/* Local landscape */}
						<motion.div
							className='absolute right-[5%] top-[7%] flex h-[28%] w-[28%] items-center justify-center rounded-full border border-primary/10 bg-[#E7E2D6] shadow-sm'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 6, 0] }
							}
							transition={{
								duration: 5.8,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
						>
							<svg
								viewBox='0 0 120 120'
								className='h-[72%] w-[72%]'
								fill='none'
							>
								<path
									d='M12 91L45 48L66 73L82 55L108 91H12Z'
									fill='#829477'
									fillOpacity='.75'
								/>
								<path
									d='M45 48L55 61L66 73M82 55L91 66'
									stroke='#E7E2D6'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M60 48V22M60 35C47 34 41 25 44 17C56 17 63 25 60 35ZM60 40C72 28 83 31 85 40C78 49 67 48 60 40Z'
									stroke='#829477'
									strokeWidth='2'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
							</svg>
						</motion.div>

						{/* Local enterprise */}
						<motion.div
							className='absolute bottom-[4%] left-[5%] flex h-[28%] w-[28%] items-center justify-center rounded-full border border-primary/10 bg-[#E7E2D6] shadow-sm'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 6, 0] }
							}
							transition={{
								duration: 5.5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
						>
							<svg
								viewBox='0 0 120 120'
								className='h-[72%] w-[72%]'
								fill='none'
							>
								<path
									d='M22 51H98L90 91H30L22 51Z'
									stroke='#829477'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M17 51L28 29H92L103 51'
									stroke='#829477'
									strokeWidth='2'
									strokeLinejoin='round'
								/>
								<path
									d='M17 51C17 60 31 60 31 51C31 60 45 60 45 51C45 60 59 60 59 51C59 60 73 60 73 51C73 60 87 60 87 51C87 60 103 60 103 51'
									stroke='#B78F69'
									strokeWidth='2'
									strokeLinecap='round'
								/>
								<path
									d='M45 91V68H75V91'
									stroke='#829477'
									strokeWidth='2'
								/>
							</svg>
						</motion.div>

						{/* Shared growth */}
						<motion.div
							className='absolute bottom-[4%] right-[5%] flex h-[28%] w-[28%] items-center justify-center rounded-full border border-primary/10 bg-[#E7E2D6] shadow-sm'
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -6, 0] }
							}
							transition={{
								duration: 5.4,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
						>
							<svg
								viewBox='0 0 120 120'
								className='h-[72%] w-[72%]'
								fill='none'
							>
								<path
									d='M60 96V49M60 68C43 45 24 51 23 67C34 82 49 81 60 68ZM60 57C76 34 96 40 97 56C86 71 71 70 60 57Z'
									stroke='#829477'
									strokeWidth='2.5'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
								<path
									d='M33 96H87'
									stroke='#B78F69'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</motion.div>
					</motion.div>

					{/* Section copy */}
					<motion.div
						{...reveal}
						className='relative z-10 max-w-xl lg:pl-4'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl'>
							{t('communities.title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg sm:leading-9'>
							{t('communities.description')}
						</p>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default SustainabilityCommunities;
