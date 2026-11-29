'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersJoiningProcess = () => {
	const t = useTranslations('HotelOwners.joiningProcess');
	const shouldReduceMotion = useReducedMotion();

	const steps = t.raw('steps') as {
		title: string;
		description: string;
	}[];

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-32 lg:py-36'>
			{/* Background detail */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full border border-shell/[0.07] sm:h-[42rem] sm:w-[42rem]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-24 top-36 h-[22rem] w-[22rem] rounded-full border border-shell/[0.07] sm:h-[32rem] sm:w-[32rem]'
			/>

			<Wrapper>
				{/* Introduction */}
				<motion.div
					initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.8, ease }}
					className='max-w-2xl'
				>
					<span className='mb-8 block h-px w-10 bg-shell/50' />

					<h2 className='font-display text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl'>
						{t('title')}
					</h2>

					<p className='mt-6 max-w-xl text-base leading-8 text-shell/65 sm:text-lg sm:leading-9'>
						{t('description')}
					</p>
				</motion.div>

				{/* Joining journey */}
				<div className='relative mt-16 border-t border-shell/15 sm:mt-20'>
					{steps.map((step, index) => (
						<motion.div
							key={step.title}
							initial={{
								opacity: 0,
								x: shouldReduceMotion ? 0 : 24,
							}}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{
								duration: 0.7,
								delay: shouldReduceMotion ? 0 : index * 0.1,
								ease,
							}}
							className='group grid gap-4 border-b border-shell/15 py-7 sm:grid-cols-[minmax(180px,0.65fr)_1fr] sm:items-center sm:gap-12 sm:py-9 lg:grid-cols-[minmax(220px,0.7fr)_1fr]'
						>
							<div className='flex items-center gap-5 sm:gap-7'>
								<span className='font-display text-3xl font-light tabular-nums text-shell/35 sm:text-4xl'>
									{String(index + 1).padStart(2, '0')}
								</span>

								<h3 className='font-display text-2xl leading-tight text-shell sm:text-3xl'>
									{step.title}
								</h3>
							</div>

							<p className='max-w-xl pl-8 text-sm leading-7 text-shell/60 transition-colors duration-300 group-hover:text-shell/85 sm:pl-0 sm:text-base'>
								{step.description}
							</p>
						</motion.div>
					))}
				</div>

				<Link
					href='/join-franchise'
					className='mt-6 group inline-flex w-fit shrink-0 items-center gap-8 border border-shell/40 px-6 py-4 text-sm font-medium text-shell transition-colors duration-300 hover:bg-shell hover:text-primary'
				>
					<span>{t('applicationButton')}</span>

					<svg
						viewBox='0 0 24 24'
						className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.5'
						aria-hidden='true'
					>
						<path d='M4 12H20M13 5L20 12L13 19' />
					</svg>
				</Link>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersJoiningProcess;
