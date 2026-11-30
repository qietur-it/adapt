'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const GovernmentPartnershipModels = () => {
	const t = useTranslations('Government.partnershipModels');
	const shouldReduceMotion = useReducedMotion();

	const models = [
		{ key: 'ppp', number: '01', symbol: '↗' },
		{ key: 'jointVenture', number: '02', symbol: '↔' },
		{ key: 'franchise', number: '03', symbol: '◈' },
		{ key: 'advisory', number: '04', symbol: '＋' },
	] as const;

	return (
		<section className='relative overflow-hidden bg-linen py-20 sm:py-24 lg:py-28'>
			{/* Background detail */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-48 top-20 h-[520px] w-[520px] rounded-full border border-primary/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-24 top-44 h-[360px] w-[360px] rounded-full border border-primary/[0.07]'
			/>

			<Wrapper className='relative z-10'>
				<div className='grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 xl:gap-28'>
					{/* Introductory column */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 25 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='lg:sticky lg:top-28 lg:self-start'
					>
						<motion.span
							initial={shouldReduceMotion ? false : { width: 0 }}
							whileInView={{ width: 48 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, ease }}
							className='mb-7 block h-px bg-primary/50'
						/>

						<p className='mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-primary/45 sm:text-xs'>
							{t('eyebrow')}
						</p>

						<h2 className='max-w-lg font-display text-4xl leading-[1.08] text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-6 max-w-md text-sm leading-8 text-primary/65 sm:text-base'>
							{t('description')}
						</p>

						{/* Decorative partnership diagram */}
						<div className='mt-10 hidden max-w-[300px] sm:block'>
							<div className='flex items-center gap-3'>
								<div className='flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 font-display text-sm text-primary'>
									A.
								</div>

								<div className='h-px flex-1 bg-primary/25' />

								<div className='flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 font-display text-sm text-primary'>
									P.
								</div>
							</div>

							<div className='mt-3 flex justify-between text-[9px] uppercase tracking-[0.18em] text-primary/40'>
								<span>{t('diagram.adapt')}</span>
								<span>{t('diagram.partner')}</span>
							</div>
						</div>
					</motion.div>

					{/* Partnership models */}
					<div className='relative'>
						{/* Animated vertical guide */}
						<div
							aria-hidden='true'
							className='absolute bottom-8 left-[19px] top-8 w-px bg-primary/15 sm:left-[23px]'
						/>

						<motion.div
							aria-hidden='true'
							initial={{ scaleY: 0 }}
							whileInView={{ scaleY: 1 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: shouldReduceMotion ? 0 : 1.6,
								ease,
							}}
							style={{ transformOrigin: 'top' }}
							className='absolute bottom-8 left-[19px] top-8 w-px bg-primary/45 sm:left-[23px]'
						/>

						<div className='space-y-3 sm:space-y-4'>
							{models.map((model, index) => (
								<motion.article
									key={model.key}
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, x: 30 }
									}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.2 }}
									transition={{
										duration: 0.75,
										delay: shouldReduceMotion
											? 0
											: index * 0.12,
										ease,
									}}
									className='group relative grid grid-cols-[40px_1fr] gap-4 sm:grid-cols-[48px_1fr] sm:gap-6'
								>
									{/* Number marker */}
									<div className='relative z-10 flex justify-center pt-7'>
										<motion.div
											whileHover={
												shouldReduceMotion
													? undefined
													: { scale: 1.12 }
											}
											className='flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-linen font-display text-xs text-primary transition-colors duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-linen sm:h-12 sm:w-12'
										>
											{model.number}
										</motion.div>
									</div>

									{/* Model row */}
									<div className='relative overflow-hidden border border-primary/15 bg-shell/55 p-5 transition-all duration-500 group-hover:border-primary/35 group-hover:bg-shell sm:p-7 lg:p-8'>
										<div className='absolute inset-y-0 left-0 w-0.5 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/60' />

										<div className='flex items-start justify-between gap-4'>
											<div className='max-w-xl'>
												<p className='mb-3 text-[9px] font-medium uppercase tracking-[0.2em] text-primary/40'>
													{t('modelLabel')}{' '}
													{model.number}
												</p>

												<h3 className='font-display text-xl leading-tight text-primary sm:text-2xl lg:text-[28px]'>
													{t(
														`models.${model.key}.title`,
													)}
												</h3>

												<p className='mt-3 text-sm leading-7 text-primary/65 sm:mt-4 sm:text-[15px]'>
													{t(
														`models.${model.key}.description`,
													)}
												</p>
											</div>

											<span
												aria-hidden='true'
												className='mt-1 hidden font-display text-2xl text-primary/20 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary/60 sm:block'
											>
												{model.symbol}
											</span>
										</div>
									</div>
								</motion.article>
							))}
						</div>
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default GovernmentPartnershipModels;
