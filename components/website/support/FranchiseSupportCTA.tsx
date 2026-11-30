'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Link from 'next/link';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const FranchiseSupportCTA = () => {
	const t = useTranslations('FranchiseSupport.cta');
	const shouldReduceMotion = useReducedMotion();

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-32 lg:py-40'>
			{/* Decorative background geometry */}
			<div className='pointer-events-none absolute inset-0 overflow-hidden'>
				<motion.div
					initial={
						shouldReduceMotion ? false : { scale: 0.7, opacity: 0 }
					}
					whileInView={{ scale: 1, opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 1.4, ease }}
					className='absolute -right-40 -top-48 h-[500px] w-[500px] rounded-full border border-shell/10 sm:-right-20 sm:-top-64 sm:h-[700px] sm:w-[700px]'
				/>
				<motion.div
					initial={
						shouldReduceMotion ? false : { scale: 0.7, opacity: 0 }
					}
					whileInView={{ scale: 1, opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 1.5, delay: 0.15, ease }}
					className='absolute -right-24 -top-32 h-[340px] w-[340px] rounded-full border border-shell/10 sm:right-0 sm:-top-40 sm:h-[480px] sm:w-[480px]'
				/>
				<div className='absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-shell/20 to-transparent' />
			</div>

			<Wrapper>
				<div className='relative z-10 flex flex-col items-start'>
					<motion.span
						initial={
							shouldReduceMotion
								? false
								: { width: 0, opacity: 0 }
						}
						whileInView={{ width: 40, opacity: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, ease }}
						className='mb-10 block h-px bg-shell/60'
					/>

					<motion.h2
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 30 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.4 }}
						transition={{ duration: 0.9, ease }}
						className='max-w-4xl font-display text-4xl leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl'
					>
						{t('title')}
					</motion.h2>

					<motion.p
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.15, ease }}
						className='mt-7 max-w-xl text-base leading-8 text-shell/70 sm:text-lg'
					>
						{t('description')}
					</motion.p>

					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 20 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.3, ease }}
						className='mt-10'
					>
						<Link
							href='/join-franchise'
							className='group inline-flex min-h-14 items-center gap-8 border border-shell/60 px-6 py-4 text-sm font-medium text-shell transition-colors duration-300 hover:bg-shell hover:text-primary sm:px-8'
						>
							<span>{t('button')}</span>
							<span className='relative flex h-5 w-5 items-center justify-center overflow-hidden'>
								<motion.span
									className='absolute'
									initial={false}
									whileHover={{ x: 24, opacity: 0 }}
									transition={{ duration: 0.25, ease }}
								>
									→
								</motion.span>
								<motion.span
									className='absolute -translate-x-6 opacity-0'
									initial={false}
									whileHover={{ x: 0, opacity: 1 }}
									transition={{ duration: 0.25, ease }}
								>
									→
								</motion.span>
							</span>
						</Link>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseSupportCTA;
