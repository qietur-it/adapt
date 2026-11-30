'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const GovernmentWhatWeBring = () => {
	const t = useTranslations('Government.whatWeBring');
	const shouldReduceMotion = useReducedMotion();

	const capabilities = [
		{ key: 'operatingModel', number: '01', symbol: '◎' },
		{ key: 'resortBrand', number: '02', symbol: '✳' },
		{ key: 'training', number: '03', symbol: '↗' },
		{ key: 'projectManagement', number: '04', symbol: '⌘' },
		{ key: 'reporting', number: '05', symbol: '≋' },
	] as const;

	return (
		<section className='relative isolate overflow-hidden bg-primary py-20 text-shell sm:py-24 lg:py-32'>
			{/* Subtle architectural grid */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 opacity-[0.055]'
				style={{
					backgroundImage:
						'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
					backgroundSize: '70px 70px',
				}}
			/>

			{/* Atmospheric rings */}
			<motion.div
				aria-hidden='true'
				animate={shouldReduceMotion ? undefined : { rotate: 360 }}
				transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
				className='pointer-events-none absolute -right-64 -top-72 h-[700px] w-[700px] rounded-full border border-shell/[0.09]'
			/>

			<motion.div
				aria-hidden='true'
				animate={shouldReduceMotion ? undefined : { rotate: -360 }}
				transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
				className='pointer-events-none absolute -right-40 -top-48 h-[500px] w-[500px] rounded-full border border-dashed border-shell/[0.08]'
			/>

			<Wrapper className='relative z-10'>
				{/* Intro */}
				<div className='grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 25 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
					>
						<motion.span
							initial={shouldReduceMotion ? false : { width: 0 }}
							whileInView={{ width: 48 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, ease }}
							className='mb-7 block h-px bg-shell/60'
						/>

						<p className='mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-shell/45 sm:text-xs'>
							{t('eyebrow')}
						</p>

						<h2 className='max-w-xl font-display text-4xl leading-[1.08] text-shell sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>
					</motion.div>

					<motion.p
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 25 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, delay: 0.15, ease }}
						className='max-w-xl text-sm leading-8 text-shell/65 sm:text-base sm:leading-9 lg:pb-1'
					>
						{t('description')}
					</motion.p>
				</div>

				{/* Capability framework */}
				<div className='relative mt-14 border-t border-shell/20 sm:mt-20'>
					{/* Progress line */}
					<motion.div
						aria-hidden='true'
						initial={{ scaleX: 0 }}
						whileInView={{ scaleX: 1 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{
							duration: shouldReduceMotion ? 0 : 1.8,
							ease,
						}}
						style={{ transformOrigin: 'left' }}
						className='absolute left-0 top-0 h-px w-full bg-shell/55'
					/>

					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'>
						{capabilities.map((item, index) => (
							<motion.article
								key={item.key}
								initial={
									shouldReduceMotion
										? false
										: { opacity: 0, y: 30 }
								}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.25 }}
								transition={{
									duration: 0.75,
									delay: shouldReduceMotion
										? 0
										: 0.12 * index,
									ease,
								}}
								className={`group relative min-h-[245px] border-b border-shell/15 px-5 py-8 sm:px-6 sm:py-9 lg:border-b-0 lg:border-r lg:px-5 lg:py-10 xl:px-7 ${
									index === 0 ? 'lg:pl-0' : ''
								} ${
									index === capabilities.length - 1
										? 'lg:border-r-0 lg:pr-0'
										: ''
								}`}
							>
								{/* Number and symbol */}
								<div className='flex items-center justify-between'>
									<span className='font-display text-sm text-shell/40'>
										{item.number}
									</span>

									<span className='flex h-10 w-10 items-center justify-center rounded-full border border-shell/20 text-lg text-shell/65 transition-all duration-500 group-hover:rotate-12 group-hover:border-shell/60 group-hover:bg-shell/10 group-hover:text-shell'>
										{item.symbol}
									</span>
								</div>

								{/* Animated accent */}
								<div className='mt-9 h-px w-8 bg-shell/35 transition-all duration-500 group-hover:w-16 group-hover:bg-shell/80' />

								<h3 className='mt-5 max-w-[220px] font-display text-xl leading-tight text-shell sm:text-2xl'>
									{t(`capabilities.${item.key}.title`)}
								</h3>

								<p className='mt-4 text-sm leading-7 text-shell/60'>
									{t(`capabilities.${item.key}.description`)}
								</p>

								{/* Decorative hover glow */}
								<div className='pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-shell/[0.035] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
							</motion.article>
						))}
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default GovernmentWhatWeBring;
