'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const ContactProcess = () => {
	const t = useTranslations('Contact.process');
	const shouldReduceMotion = useReducedMotion();

	const steps = [
		{
			number: '01',
			title: t('steps.acknowledge.title'),
			description: t('steps.acknowledge.description'),
		},
		{
			number: '02',
			title: t('steps.contact.title'),
			description: t('steps.contact.description'),
		},
		{
			number: '03',
			title: t('steps.call.title'),
			description: t('steps.call.description'),
		},
		{
			number: '04',
			title: t('steps.review.title'),
			description: t('steps.review.description'),
		},
	];

	return (
		<section className='relative isolate overflow-hidden bg-primary py-20 sm:py-24 md:py-32'>
			{/* Decorative background */}
			<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: 360 }}
					transition={{
						duration: 90,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full border border-shell/[0.08]'
				/>

				<motion.div
					animate={shouldReduceMotion ? {} : { rotate: -360 }}
					transition={{
						duration: 110,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -bottom-64 -left-40 h-[38rem] w-[38rem] rounded-full border border-shell/[0.08]'
				/>

				<div
					className='absolute inset-0 opacity-[0.045]'
					style={{
						backgroundImage:
							'linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)',
						backgroundSize: '65px 65px',
					}}
				/>
			</div>

			<Wrapper>
				{/* Section heading */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.8, ease }}
					className='mx-auto mb-16 max-w-2xl text-center md:mb-24'
				>
					<span className='mb-5 block text-[10px] uppercase tracking-[0.3em] text-shell/55 sm:text-xs'>
						{t('eyebrow')}
					</span>

					<h2 className='font-display text-3xl leading-[1.15] text-shell sm:text-4xl md:text-5xl'>
						{t('title')}
					</h2>

					<p className='mx-auto mt-6 max-w-xl text-sm leading-7 text-shell/70 sm:text-base sm:leading-8'>
						{t('description')}
					</p>
				</motion.div>

				{/* Process steps */}
				<div className='relative grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4 lg:gap-8'>
					{/* Desktop connecting line */}
					<div className='absolute left-0 right-0 top-[23px] hidden h-px bg-shell/25 lg:block' />

					{/* Mobile connecting line */}
					<div className='absolute bottom-8 left-[23px] top-6 w-px bg-shell/25 sm:hidden' />

					{steps.map((step, index) => (
						<motion.div
							key={step.number}
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, y: 35 }
							}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.7,
								delay: shouldReduceMotion ? 0 : index * 0.12,
								ease,
							}}
							className='group relative flex gap-6 sm:gap-5 lg:flex-col lg:gap-8'
						>
							{/* Number */}
							<div className='relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-shell/30 bg-shell text-xs tracking-wider text-primary transition-all duration-500 group-hover:border-shell group-hover:bg-primary group-hover:text-shell lg:h-[46px] lg:w-[46px]'>
								{step.number}
							</div>

							{/* Content */}
							<div className='max-w-sm pb-2 pt-1 lg:pt-0'>
								<h3 className='font-display text-xl leading-snug text-shell sm:text-2xl'>
									{step.title}
								</h3>

								<p className='mt-4 text-sm leading-7 text-shell/65 transition-colors duration-500 group-hover:text-shell/85 sm:text-[15px] sm:leading-8'>
									{step.description}
								</p>
							</div>
						</motion.div>
					))}
				</div>
			</Wrapper>
		</section>
	);
};

export default ContactProcess;
