'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import Image from 'next/image';

const ease = [0.22, 1, 0.36, 1] as const;

const OurResortsHero = () => {
	const t = useTranslations('OurResorts.hero');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='relative overflow-hidden bg-shell pt-24 sm:pt-28 lg:pt-32'>
			<Wrapper>
				<div className='relative grid items-end gap-10 pb-14 sm:pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-20'>
					{/* Editorial introduction */}
					<motion.div
						initial={{
							opacity: 0,
							y: shouldReduceMotion ? 0 : 30,
						}}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, ease }}
						className='relative z-10 max-w-xl'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h1 className='font-display text-5xl leading-[1.04] tracking-tight text-primary sm:text-6xl lg:text-7xl xl:text-[5.5rem]'>
							{t('title')}
						</h1>

						<p className='mt-6 max-w-sm text-base leading-8 text-primary/65 sm:text-lg sm:leading-9'>
							{t('description')}
						</p>
					</motion.div>

					{/* Resort visual */}
					<motion.div
						initial={{
							opacity: 0,
							clipPath: shouldReduceMotion
								? 'inset(0)'
								: 'inset(12% 0 0 12%)',
						}}
						animate={{
							opacity: 1,
							clipPath: 'inset(0)',
						}}
						transition={{ duration: 1.2, ease, delay: 0.15 }}
						className='relative min-h-[280px] overflow-hidden sm:min-h-[390px] lg:min-h-[460px]'
					>
						<div className='absolute inset-0'>
							<div className='h-full w-full'>
								{/* <div className='h-full w-full bg-primary/10'>
									<Image
                                        width={800}
                                        height={600}
                                        src=
                                        alt=''
										className='h-full w-full object-cover'
									/>
								</div> */}

								<div
									className='absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] hover:scale-105'
									style={{
										backgroundImage: "url('/images/resorts/hero.webp')",
									}}
								/>
							</div>
						</div>

						{/* Image treatment */}
						<div className='absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent' />

						{/* Architectural frame */}
						<div className='pointer-events-none absolute inset-5 border border-shell/40 sm:inset-7' />

						{/* Decorative corner */}
						<motion.div
							initial={{ scaleY: 0 }}
							animate={{ scaleY: 1 }}
							transition={{ duration: 0.8, delay: 0.8, ease }}
							className='absolute bottom-0 right-0 h-20 w-px origin-bottom bg-shell/70 sm:h-28'
						/>
					</motion.div>
				</div>
			</Wrapper>

			{/* Subtle lower divider */}
			<div className='h-px w-full bg-primary/10' />
		</section>
	);
};

export default OurResortsHero;
