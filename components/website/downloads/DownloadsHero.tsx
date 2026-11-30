'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const DownloadsHero = () => {
	const t = useTranslations('Downloads.hero');
	const shouldReduceMotion = useReducedMotion() ?? false;

	return (
		<section className='relative overflow-hidden bg-shell'>
			<Wrapper className='relative grid min-h-[68svh] items-center gap-14 py-20 sm:py-24 lg:min-h-[72svh] lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:py-28'>
				{/* Hero copy */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.9, ease }}
					className='relative z-10 max-w-2xl'
				>
					<span className='mb-9 block h-px w-10 bg-primary/50' />

					<h1 className='font-display text-5xl leading-[1.04] tracking-tight text-primary sm:text-6xl lg:text-7xl xl:text-[5.5rem]'>
						{t('title')}
					</h1>

					<p className='mt-7 max-w-lg text-base leading-8 text-primary/70 sm:text-lg sm:leading-9'>
						{t('description')}
					</p>
				</motion.div>

				{/* Document library illustration */}
				<motion.div
					initial={
						shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }
					}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1, delay: 0.15, ease }}
					className='relative mx-auto flex w-full max-w-[540px] items-center justify-center py-8 sm:py-12 lg:py-0'
				>
					<div className='relative aspect-[1.15/1] w-full'>
						{/* Background graphic */}
						<div className='absolute inset-[8%] border border-primary/10' />
						<div className='absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10' />
						<div className='absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10' />

						{/* Small decorative markers */}
						<span className='absolute left-[13%] top-[20%] h-2 w-2 bg-primary/40' />
						<span className='absolute bottom-[17%] right-[15%] h-2 w-2 bg-primary/40' />
						<span className='absolute right-[18%] top-[13%] h-1.5 w-1.5 bg-primary/30' />

						{/* Back document */}
						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, -7, 0] }
							}
							transition={{
								duration: 6,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute left-[14%] top-[17%] h-[65%] w-[48%] border border-primary/20 bg-linen p-5 shadow-[0_20px_45px_rgba(35,45,35,0.06)] sm:p-7'
						>
							<div className='flex items-center justify-between border-b border-primary/15 pb-4'>
								<span className='text-[8px] uppercase tracking-[0.2em] text-primary/60 sm:text-[9px]'>
									ADAPT / PARTNERS
								</span>
								<span className='h-2 w-2 bg-primary/30' />
							</div>

							<div className='mt-8 space-y-3'>
								<div className='h-2 w-[80%] bg-primary/70' />
								<div className='h-2 w-[58%] bg-primary/20' />
								<div className='h-2 w-[70%] bg-primary/20' />
							</div>

							<div className='mt-8 grid grid-cols-2 gap-3'>
								<div className='aspect-[1.25/1] border border-primary/10 bg-primary/[0.04]' />
								<div className='aspect-[1.25/1] border border-primary/10 bg-primary/[0.04]' />
							</div>

							<div className='mt-6 space-y-2'>
								<div className='h-px w-full bg-primary/15' />
								<div className='h-1.5 w-[85%] bg-primary/15' />
								<div className='h-1.5 w-[65%] bg-primary/15' />
							</div>
						</motion.div>

						{/* Main document */}
						<motion.div
							animate={
								shouldReduceMotion
									? undefined
									: { y: [0, 8, 0] }
							}
							transition={{
								duration: 7,
								repeat: Infinity,
								ease: 'easeInOut',
							}}
							className='absolute bottom-[8%] right-[9%] z-10 flex h-[74%] w-[51%] flex-col border border-primary/20 bg-primary p-5 text-shell shadow-[0_25px_55px_rgba(35,45,35,0.18)] sm:p-7'
						>
							<div className='flex items-center justify-between border-b border-shell/25 pb-4'>
								<span className='text-[8px] uppercase tracking-[0.22em] text-shell/70 sm:text-[9px]'>
									ADAPT RESORTS
								</span>
								<span className='text-[8px] tracking-widest text-shell/50'>
									01
								</span>
							</div>

							<div className='mt-auto'>
								<div className='mb-5 h-px w-8 bg-shell/60' />
								<p className='font-display text-2xl leading-tight text-shell sm:text-3xl lg:text-4xl'>
									Partnership
									<br />
									Resources
								</p>
								<p className='mt-4 text-[8px] uppercase tracking-[0.2em] text-shell/55 sm:text-[9px]'>
									INFORMATION / DOCUMENTS
								</p>
							</div>

							<div className='mt-8 flex items-end justify-between border-t border-shell/25 pt-4'>
								<span className='text-[8px] uppercase tracking-[0.18em] text-shell/60'>
									ADAPT
								</span>
								<span className='font-display text-xl text-shell/60'>
									A.
								</span>
							</div>
						</motion.div>

						{/* Floating document label */}
						<motion.div
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, x: 15 }
							}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.8, ease }}
							className='absolute right-0 top-[10%] z-20 border border-primary/15 bg-shell px-4 py-3 shadow-sm sm:right-[2%] sm:px-5'
						>
							<span className='block text-[8px] uppercase tracking-[0.2em] text-primary/45'>
								RESOURCE LIBRARY
							</span>
							<span className='mt-1 block font-display text-sm text-primary sm:text-base'>
								For partners
							</span>
						</motion.div>

						{/* Bottom caption */}
						<div className='absolute bottom-[3%] left-[4%] z-20 flex items-center gap-3'>
							<span className='h-px w-7 bg-primary/40' />
							<span className='text-[8px] uppercase tracking-[0.2em] text-primary/50'>
								Knowledge for better partnerships
							</span>
						</div>
					</div>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default DownloadsHero;
