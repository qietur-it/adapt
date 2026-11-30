'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const GovernmentGovernance = () => {
	const t = useTranslations('Government.governance');
	const reduceMotion = useReducedMotion();

	const principles = [
		{ key: 'targets', number: '01', symbol: '◎' },
		{ key: 'reporting', number: '02', symbol: '▤' },
		{ key: 'communication', number: '03', symbol: '↗' },
	] as const;

	return (
		<section className='relative isolate overflow-hidden bg-shell py-20 text-primary sm:py-24 lg:py-28'>
			{/* Background detail */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full border border-primary/[0.06]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-16 -top-16 h-[26rem] w-[26rem] rounded-full border border-primary/[0.06]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute bottom-0 left-0 h-72 w-72 -translate-x-1/2 translate-y-1/2 rounded-full border border-primary/[0.05]'
			/>

			<Wrapper>
				{/* Heading */}
				<div className='grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20'>
					<motion.div
						initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
					>
						<div className='mb-7 flex items-center gap-3'>
							<span className='h-px w-9 bg-primary/40' />
							<span className='text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/50'>
								{t('eyebrow')}
							</span>
						</div>

						<h2 className='max-w-xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.8rem]'>
							{t('title')}
						</h2>
					</motion.div>

					<motion.p
						initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, delay: 0.12, ease }}
						className='max-w-xl text-sm leading-7 text-primary/65 sm:text-base sm:leading-8 lg:justify-self-end'
					>
						{t('description')}
					</motion.p>
				</div>

				{/* Governance framework */}
				<div className='relative mt-16 border-y border-primary/15 lg:mt-20'>
					{/* Framework header */}
					<div className='flex flex-wrap items-center justify-between gap-4 border-b border-primary/10 py-5'>
						<span className='text-[9px] font-semibold uppercase tracking-[0.22em] text-primary/50'>
							{t('frameworkLabel')}
						</span>

						<div className='flex items-center gap-2'>
							<span className='relative flex h-2 w-2'>
								<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7D8A70] opacity-40' />
								<span className='relative inline-flex h-2 w-2 rounded-full bg-[#7D8A70]' />
							</span>
							<span className='text-[9px] uppercase tracking-[0.18em] text-primary/50'>
								{t('frameworkStatus')}
							</span>
						</div>
					</div>

					<div className='grid lg:grid-cols-[0.72fr_1.28fr]'>
						{/* Left: framework identity */}
						<motion.div
							initial={{ opacity: 0, x: reduceMotion ? 0 : -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 0.8, ease }}
							className='relative flex min-h-[260px] flex-col justify-between border-b border-primary/10 py-9 lg:min-h-[390px] lg:border-b-0 lg:border-r lg:px-8 lg:py-10 lg:first:pl-0'
						>
							<div>
								<span className='font-display text-6xl tracking-[-0.06em] text-primary/15 sm:text-7xl'>
									03
								</span>

								<h3 className='mt-5 max-w-xs font-display text-2xl leading-tight sm:text-3xl'>
									{t('frameworkTitle')}
								</h3>

								<p className='mt-4 max-w-sm text-sm leading-7 text-primary/60'>
									{t('frameworkDescription')}
								</p>
							</div>

							<div className='mt-8 flex items-center gap-3'>
								<div className='flex h-9 w-9 items-center justify-center rounded-full border border-primary/20'>
									<span className='font-display text-sm'>
										A
									</span>
								</div>
								<span className='text-[9px] uppercase tracking-[0.18em] text-primary/45'>
									{t('frameworkSignature')}
								</span>
							</div>
						</motion.div>

						{/* Right: three governance principles */}
						<div className='lg:pl-10'>
							{principles.map((item, index) => (
								<motion.div
									key={item.key}
									initial={{
										opacity: 0,
										x: reduceMotion ? 0 : 24,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.25 }}
									transition={{
										duration: 0.7,
										delay: reduceMotion ? 0 : index * 0.12,
										ease,
									}}
									className='group grid grid-cols-[42px_1fr_32px] items-start gap-4 border-b border-primary/10 py-8 last:border-0 sm:grid-cols-[52px_1fr_40px] sm:gap-6 lg:py-9'
								>
									<span className='pt-1 text-[10px] tabular-nums text-primary/40'>
										{item.number}
									</span>

									<div>
										<h4 className='font-display text-xl leading-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-2xl'>
											{t(`principles.${item.key}.title`)}
										</h4>
										<p className='mt-3 max-w-lg text-sm leading-7 text-primary/60'>
											{t(
												`principles.${item.key}.description`,
											)}
										</p>
									</div>

									<span className='flex h-8 w-8 items-center justify-center rounded-full border border-primary/15 text-sm text-primary/55 transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-shell sm:h-10 sm:w-10'>
										{item.symbol}
									</span>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default GovernmentGovernance;
