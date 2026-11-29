'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const LeadershipHero = () => {
	const t = useTranslations('Leadership');
	const shouldReduceMotion = useReducedMotion() ?? false;

	return (
		<section className='relative isolate flex min-h-[480px] overflow-hidden bg-shell pb-16 pt-32 text-primary sm:min-h-[540px] sm:pb-20 sm:pt-36 lg:min-h-[590px] lg:pb-24 lg:pt-40'>
			{/* Architectural background detail */}
			<div className='pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] overflow-hidden lg:block'>
				<div className='absolute -right-20 top-1/2 aspect-square w-[620px] -translate-y-1/2 rounded-full border border-primary/[0.07]' />
				<div className='absolute -right-4 top-1/2 aspect-square w-[470px] -translate-y-1/2 rounded-full border border-primary/[0.08]' />
				<div className='absolute right-[110px] top-1/2 aspect-square w-[320px] -translate-y-1/2 rounded-full border border-primary/[0.09]' />
			</div>

			<Wrapper className='relative z-10 flex w-full flex-col justify-end'>
				<div className='grid items-end gap-12 lg:grid-cols-[1fr_0.7fr] lg:gap-16'>
					{/* Main heading */}
					<div className='relative'>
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
									: { opacity: 0, y: 35 }
							}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, delay: 0.12, ease }}
							className='max-w-4xl font-display text-3xl leading-tight text-primary sm:text-4xl md:text-5xl lg:text-5xl'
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
							transition={{ duration: 0.8, delay: 0.35, ease }}
							className='mt-8 max-w-sm text-base leading-8 text-primary/65 sm:mt-10 sm:text-lg'
						>
							{t('hero.description')}
						</motion.p>
					</div>

					{/* Adapt monogram composition */}
					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, scale: 0.9, x: 20 }
						}
						animate={{ opacity: 1, scale: 1, x: 0 }}
						transition={{ duration: 1.2, delay: 0.25, ease }}
						className='relative hidden h-[300px] items-center justify-center lg:flex'
						aria-hidden='true'
					>
						<motion.div
							animate={
								shouldReduceMotion ? undefined : { rotate: 360 }
							}
							transition={{
								duration: 75,
								repeat: Infinity,
								ease: 'linear',
							}}
							className='absolute h-[270px] w-[270px] rounded-full border border-dashed border-primary/15'
						>
							<span className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-primary/60' />
						</motion.div>

						<div className='absolute h-[210px] w-[210px] rounded-full border border-primary/10' />

						<div className='relative flex h-[170px] w-[170px] items-center justify-center rounded-full bg-primary shadow-[0_25px_70px_rgba(35,55,43,0.16)]'>
							<span className='font-display text-[118px] leading-none tracking-[-0.12em] text-shell'>
								A
							</span>

							<span className='absolute bottom-8 right-8 h-2 w-2 rounded-full bg-[#B6C5A8]' />
						</div>

						{/* Floating markers */}
						<motion.span
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -8, 0] }
							}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute left-[8%] top-[23%] h-3 w-3 rounded-full border border-primary/30'
						/>

						<motion.span
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 8, 0] }
							}
							transition={{
								duration: 5.5,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute bottom-[18%] right-[8%] h-2 w-2 rounded-full bg-primary/40'
						/>
					</motion.div>
				</div>

				{/* Bottom editorial rule */}
				<motion.div
					initial={shouldReduceMotion ? false : { scaleX: 0 }}
					animate={{ scaleX: 1 }}
					transition={{ duration: 1.1, delay: 0.55, ease }}
					className='mt-16 h-px w-full origin-left bg-primary/15 sm:mt-20 lg:mt-24'
				/>
			</Wrapper>
		</section>
	);
};

export default LeadershipHero;
