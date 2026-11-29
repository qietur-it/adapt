'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const impactItems = [
	{
		key: 'employment',
		number: '01',
		symbol: '↗',
		accent: 'bg-primary',
	},
	{
		key: 'supply',
		number: '02',
		symbol: '⌁',
		accent: 'bg-[#A88B67]',
	},
	{
		key: 'environment',
		number: '03',
		symbol: '✳',
		accent: 'bg-[#7D8A70]',
	},
] as const;

const GovernmentLocalBenefits = () => {
	const t = useTranslations('Government.localBenefits');
	const reduceMotion = useReducedMotion();

	const reveal = {
		hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease },
		},
	};

	return (
		<section className='relative isolate overflow-hidden bg-linen py-20 text-primary sm:py-24 lg:py-32'>
			{/* Decorative background */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full border border-primary/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-24 top-26 h-[22rem] w-[22rem] rounded-full border border-primary/[0.07]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-8 top-42 h-[16rem] w-[16rem] rounded-full border border-primary/[0.07]'
			/>

			<Wrapper>
				<div className='grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24'>
					{/* Editorial introduction */}
					<motion.div
						variants={reveal}
						initial='hidden'
						whileInView='visible'
						viewport={{ once: true, amount: 0.25 }}
						className='relative flex flex-col justify-between'
					>
						<div>
							<div className='mb-7 flex items-center gap-3'>
								<span className='h-px w-9 bg-primary/50' />
								<span className='text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/60'>
									{t('eyebrow')}
								</span>
							</div>

							<h2 className='max-w-xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.8rem]'>
								{t('title')}
							</h2>

							<p className='mt-7 max-w-md text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
								{t('description')}
							</p>
						</div>

						{/* Local impact graphic */}
						<div className='relative mt-14 hidden min-h-[220px] items-center justify-center lg:flex'>
							<div className='absolute h-48 w-48 rounded-full border border-primary/10' />
							<div className='absolute h-36 w-36 rounded-full border border-primary/15' />
							<div className='absolute h-24 w-24 rounded-full border border-primary/20' />

							<motion.div
								animate={
									reduceMotion ? undefined : { rotate: 360 }
								}
								transition={{
									duration: 40,
									repeat: Infinity,
									ease: 'linear',
								}}
								className='absolute h-48 w-48'
							>
								<span className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#A88B67]' />
								<span className='absolute bottom-5 right-5 h-2 w-2 rounded-full bg-primary/40' />
							</motion.div>

							<div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-primary text-shell'>
								<span className='font-display text-2xl'>A</span>
							</div>

							<span className='absolute left-[12%] top-[25%] text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								People
							</span>
							<span className='absolute bottom-[18%] right-[10%] text-[9px] uppercase tracking-[0.2em] text-primary/45'>
								Place
							</span>
						</div>
					</motion.div>

					{/* Community impact layers */}
					<div className='relative'>
						<div className='absolute bottom-8 left-[27px] top-8 w-px bg-primary/10 sm:left-[35px]' />

						<div className='space-y-0'>
							{impactItems.map((item, index) => (
								<motion.article
									key={item.key}
									initial={{
										opacity: 0,
										x: reduceMotion ? 0 : 32,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.75,
										delay: reduceMotion ? 0 : index * 0.14,
										ease,
									}}
									className='group relative grid grid-cols-[56px_1fr] gap-5 border-b border-primary/10 py-8 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[72px_1fr] sm:gap-7 sm:py-10'
								>
									{/* Number marker */}
									<div className='relative z-10 flex justify-center'>
										<div className='flex h-14 w-14 items-center justify-center rounded-full border border-primary/15 bg-linen transition-colors duration-500 group-hover:border-primary group-hover:bg-primary sm:h-[72px] sm:w-[72px]'>
											<span className='font-display text-lg text-primary/60 transition-colors duration-500 group-hover:text-shell sm:text-xl'>
												{item.number}
											</span>
										</div>
									</div>

									{/* Impact content */}
									<div className='min-w-0 pt-1'>
										<div className='mb-3 flex items-center gap-3'>
											<span
												className={`flex h-7 w-7 items-center justify-center rounded-full text-sm text-shell ${item.accent}`}
											>
												{item.symbol}
											</span>
											<span className='text-[9px] font-semibold uppercase tracking-[0.2em] text-primary/45'>
												{t(`items.${item.key}.label`)}
											</span>
										</div>

										<h3 className='font-display text-2xl leading-tight tracking-[-0.025em] sm:text-[1.8rem]'>
											{t(`items.${item.key}.title`)}
										</h3>

										<p className='mt-3 max-w-lg text-sm leading-7 text-primary/60'>
											{t(`items.${item.key}.description`)}
										</p>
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

export default GovernmentLocalBenefits;
