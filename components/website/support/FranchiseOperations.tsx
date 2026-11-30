'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const FranchiseOperations = () => {
	const t = useTranslations('FranchiseSupport.operations');
	const shouldReduceMotion = useReducedMotion();

	const reveal = {
		hidden: { opacity: 0, y: 24 },
		visible: { opacity: 1, y: 0 },
	};

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'>
					<motion.div
						initial={shouldReduceMotion ? false : 'hidden'}
						whileInView='visible'
						viewport={{ once: true, amount: 0.3 }}
						variants={reveal}
						transition={{ duration: 0.8, ease }}
					>
						<span className='mb-8 block h-px w-10 bg-shell/50' />

						<h2 className='max-w-xl font-display text-4xl leading-[1.12] sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-shell/70 sm:text-lg'>
							{t('description')}
						</p>
					</motion.div>

					<motion.div
						initial={
							shouldReduceMotion
								? false
								: { opacity: 0, scale: 0.96 }
						}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1, ease }}
						className='relative mx-auto w-full max-w-xl'
					>
						<div className='absolute -inset-8 rounded-full bg-shell/[0.035] blur-3xl' />

						<div className='relative border border-shell/20 bg-shell/[0.045] p-5 sm:p-7'>
							<div className='flex items-center justify-between border-b border-shell/15 pb-5'>
								<div className='flex items-center gap-2'>
									<span className='h-2 w-2 rounded-full bg-shell/70' />
									<span className='h-2 w-2 rounded-full bg-shell/30' />
									<span className='h-2 w-2 rounded-full bg-shell/30' />
								</div>

								<div className='h-px w-16 bg-shell/30' />
							</div>

							<div className='grid grid-cols-3 gap-3 py-6'>
								{[0, 1, 2].map((item) => (
									<motion.div
										key={item}
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 12 }
										}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.6,
											delay: shouldReduceMotion
												? 0
												: 0.2 + item * 0.12,
											ease,
										}}
										className='border border-shell/15 bg-shell/[0.045] p-3 sm:p-4'
									>
										<div className='h-1.5 w-8 bg-shell/25' />
										<div className='mt-4 h-5 w-10 bg-shell/65 sm:w-14' />
										<div className='mt-3 h-1 w-full bg-shell/10'>
											<motion.div
												initial={{ width: 0 }}
												whileInView={{
													width: `${55 + item * 15}%`,
												}}
												viewport={{ once: true }}
												transition={{
													duration: 1.1,
													delay: shouldReduceMotion
														? 0
														: 0.5 + item * 0.12,
													ease,
												}}
												className='h-full bg-shell/55'
											/>
										</div>
									</motion.div>
								))}
							</div>

							<div className='grid gap-4 sm:grid-cols-[1.3fr_0.7fr]'>
								<div className='border border-shell/15 bg-shell/[0.045] p-4 sm:p-5'>
									<div className='mb-6 flex items-center justify-between'>
										<div className='h-1.5 w-20 bg-shell/35' />
										<div className='h-1.5 w-8 bg-shell/20' />
									</div>

									<svg
										viewBox='0 0 300 125'
										className='w-full overflow-visible'
										fill='none'
										aria-hidden='true'
									>
										{[25, 55, 85, 115].map((y) => (
											<path
												key={y}
												d={`M0 ${y}H300`}
												stroke='currentColor'
												strokeOpacity='0.12'
												strokeWidth='1'
											/>
										))}

										<motion.path
											d='M0 95C30 90 42 70 70 76C98 82 110 43 140 52C170 61 183 25 210 38C237 51 257 15 300 20'
											stroke='currentColor'
											strokeWidth='2'
											strokeLinecap='round'
											strokeDasharray='500'
											initial={{ strokeDashoffset: 500 }}
											whileInView={{
												strokeDashoffset: 0,
											}}
											viewport={{ once: true }}
											transition={{
												duration: 1.8,
												delay: shouldReduceMotion
													? 0
													: 0.4,
												ease,
											}}
										/>

										<motion.circle
											cx='300'
											cy='20'
											r='4'
											fill='currentColor'
											initial={{ scale: 0 }}
											whileInView={{ scale: 1 }}
											viewport={{ once: true }}
											transition={{
												delay: shouldReduceMotion
													? 0
													: 2,
												duration: 0.3,
											}}
										/>
									</svg>
								</div>

								<div className='flex flex-col justify-between border border-shell/15 bg-shell/[0.045] p-4 sm:p-5'>
									<div className='h-1.5 w-12 bg-shell/35' />

									<div className='mx-auto my-5 flex h-20 w-20 items-center justify-center rounded-full border border-shell/20'>
										<motion.div
											animate={
												shouldReduceMotion
													? undefined
													: { rotate: 360 }
											}
											transition={{
												duration: 18,
												repeat: Infinity,
												ease: 'linear',
											}}
											className='flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-shell/45'
										>
											<span className='h-5 w-5 rounded-full bg-shell/65' />
										</motion.div>
									</div>

									<div className='space-y-2'>
										<div className='h-1.5 w-full bg-shell/20' />
										<div className='h-1.5 w-2/3 bg-shell/20' />
									</div>
								</div>
							</div>

							<div className='mt-4 flex items-center gap-2 border-t border-shell/15 pt-5'>
								{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
									(item) => (
										<motion.span
											key={item}
											initial={
												shouldReduceMotion
													? false
													: {
															scaleY: 0.2,
															opacity: 0.3,
														}
											}
											whileInView={{
												scaleY: 1,
												opacity: 1,
											}}
											viewport={{ once: true }}
											transition={{
												duration: 0.4,
												delay: shouldReduceMotion
													? 0
													: item * 0.04,
												ease,
											}}
											className='h-5 flex-1 origin-bottom bg-shell/25'
										/>
									),
								)}
							</div>
						</div>

						<motion.div
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, x: 18 }
							}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.5, ease }}
							className='absolute -bottom-5 -left-5 h-16 w-16 border-b border-l border-shell/40 sm:-bottom-7 sm:-left-7 sm:h-20 sm:w-20'
						/>
						<div className='absolute -right-3 -top-3 h-10 w-10 border-r border-t border-shell/40 sm:-right-5 sm:-top-5 sm:h-14 sm:w-14' />
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default FranchiseOperations;
