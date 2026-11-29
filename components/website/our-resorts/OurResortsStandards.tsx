'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const icons = [
	// Design
	<svg viewBox='0 0 48 48' fill='none' className='h-7 w-7' key='design'>
		<path
			d='M7 40V17L24 7L41 17V40H7Z'
			stroke='currentColor'
			strokeWidth='1.3'
		/>
		<path
			d='M17 40V25H31V40M7 17H41M24 7V17'
			stroke='currentColor'
			strokeWidth='1.3'
		/>
		<path d='M12 22H16M32 22H36' stroke='currentColor' strokeWidth='1.3' />
	</svg>,

	// Service
	<svg viewBox='0 0 48 48' fill='none' className='h-7 w-7' key='service'>
		<path d='M24 6V42M6 24H42' stroke='currentColor' strokeWidth='1.3' />
		<circle
			cx='24'
			cy='24'
			r='13'
			stroke='currentColor'
			strokeWidth='1.3'
		/>
		<path
			d='M18 25L22 29L31 19'
			stroke='currentColor'
			strokeWidth='1.3'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>,

	// Facilities
	<svg viewBox='0 0 48 48' fill='none' className='h-7 w-7' key='facilities'>
		<rect
			x='7'
			y='9'
			width='34'
			height='30'
			stroke='currentColor'
			strokeWidth='1.3'
		/>
		<path
			d='M7 19H41M18 9V39M30 9V39M18 19V39M30 19V39'
			stroke='currentColor'
			strokeWidth='1.1'
		/>
	</svg>,

	// Quality
	<svg viewBox='0 0 48 48' fill='none' className='h-7 w-7' key='quality'>
		<path
			d='M24 5L39 12V23C39 33 32 40 24 43C16 40 9 33 9 23V12L24 5Z'
			stroke='currentColor'
			strokeWidth='1.3'
		/>
		<path
			d='M17 24L22 29L32 18'
			stroke='currentColor'
			strokeWidth='1.5'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>,
];

const OurResortsStandards = () => {
	const t = useTranslations('OurResorts.standards');
	const shouldReduceMotion = useReducedMotion();

	const standards = t.raw('items') as {
		title: string;
		description: string;
	}[];

	const reveal = {
		hidden: {
			opacity: 0,
			y: shouldReduceMotion ? 0 : 28,
		},
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease },
		},
	};

	return (
		<section className='relative overflow-hidden bg-shell py-24 sm:py-28 lg:py-36'>
			{/* Background geometry */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full border border-primary/[0.06]'
			/>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-24 top-[38%] h-[18rem] w-[18rem] rounded-full border border-primary/[0.06]'
			/>

			<Wrapper>
				{/* Introduction */}
				<motion.div
					variants={reveal}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.3 }}
					className='mx-auto max-w-3xl text-center'
				>
					<span className='mx-auto mb-8 block h-px w-10 bg-primary/50' />

					<h2 className='font-display text-4xl leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl'>
						{t('title')}
					</h2>

					<p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-primary/60 sm:text-lg sm:leading-9'>
						{t('description')}
					</p>
				</motion.div>

				{/* Main composition */}
				<div className='relative mx-auto mt-20 max-w-6xl lg:mt-28'>
					{/* Connecting lines - desktop */}
					<svg
						viewBox='0 0 1000 560'
						fill='none'
						className='pointer-events-none absolute inset-0 hidden h-full w-full lg:block'
						aria-hidden='true'
					>
						<motion.path
							d='M500 280L220 115M500 280L780 115M500 280L220 445M500 280L780 445'
							stroke='#8E927B'
							strokeWidth='1'
							strokeDasharray='5 7'
							initial={{ pathLength: 0, opacity: 0 }}
							whileInView={{ pathLength: 1, opacity: 0.6 }}
							viewport={{ once: true }}
							transition={{ duration: 1.8, delay: 0.4, ease }}
						/>
					</svg>

					<div className='grid items-center gap-12 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-10'>
						{/* Left standards */}
						<div className='flex flex-col gap-12 sm:gap-16'>
							{[standards[0], standards[1]].map((item, index) => (
								<motion.div
									key={item.title}
									initial={{
										opacity: 0,
										x: shouldReduceMotion ? 0 : -35,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.8,
										delay: shouldReduceMotion
											? 0
											: index * 0.15,
										ease,
									}}
									className='group relative flex gap-5 sm:gap-6 lg:justify-end lg:text-right'
								>
									<div className='order-2 max-w-[280px] lg:order-1'>
										<h3 className='font-display text-2xl text-primary sm:text-3xl'>
											{item.title}
										</h3>
										<p className='mt-3 text-sm leading-7 text-primary/55 sm:text-base'>
											{item.description}
										</p>
									</div>

									<div className='relative order-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-shell lg:order-2'>
										{icons[index]}
									</div>
								</motion.div>
							))}
						</div>

						{/* Central resort blueprint */}
						<motion.div
							initial={{
								opacity: 0,
								scale: shouldReduceMotion ? 1 : 0.8,
							}}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 1.1, ease }}
							className='relative mx-auto aspect-square w-full max-w-[390px]'
						>
							{/* Rotating outer ring */}
							<motion.div
								animate={
									shouldReduceMotion
										? undefined
										: { rotate: 360 }
								}
								transition={{
									duration: 65,
									repeat: Infinity,
									ease: 'linear',
								}}
								className='absolute inset-0 rounded-full border border-dashed border-primary/20'
							>
								<span className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-primary/60' />
								<span className='absolute bottom-1/2 right-0 h-2 w-2 translate-y-1/2 rounded-full bg-primary/60' />
							</motion.div>

							{/* Inner rings */}
							<div className='absolute inset-[8%] rounded-full border border-primary/15' />
							<div className='absolute inset-[18%] rounded-full border border-primary/15' />

							{/* Central architectural artwork */}
							<div className='absolute inset-[23%] flex items-center justify-center overflow-hidden rounded-full bg-[#e8e1d5]'>
								<motion.svg
									viewBox='0 0 300 300'
									fill='none'
									className='h-full w-full p-5 sm:p-7'
									initial={{ opacity: 0 }}
									whileInView={{ opacity: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.8, delay: 0.4 }}
									aria-hidden='true'
								>
									<motion.path
										d='M30 210L150 120L270 210'
										stroke='#68765F'
										strokeWidth='3'
										strokeLinecap='round'
										strokeLinejoin='round'
										initial={{ pathLength: 0 }}
										whileInView={{ pathLength: 1 }}
										viewport={{ once: true }}
										transition={{
											duration: 1.5,
											delay: 0.5,
											ease,
										}}
									/>
									<motion.path
										d='M50 205V255H250V205'
										stroke='#68765F'
										strokeWidth='2'
										initial={{ pathLength: 0 }}
										whileInView={{ pathLength: 1 }}
										viewport={{ once: true }}
										transition={{
											duration: 1.2,
											delay: 0.9,
											ease,
										}}
									/>
									<motion.path
										d='M80 255V185H220V255'
										stroke='#68765F'
										strokeWidth='2'
										initial={{ pathLength: 0 }}
										whileInView={{ pathLength: 1 }}
										viewport={{ once: true }}
										transition={{
											duration: 1.2,
											delay: 1,
											ease,
										}}
									/>
									<motion.path
										d='M125 255V215C125 201 136 190 150 190C164 190 175 201 175 215V255'
										stroke='#68765F'
										strokeWidth='2'
										initial={{ pathLength: 0 }}
										whileInView={{ pathLength: 1 }}
										viewport={{ once: true }}
										transition={{
											duration: 1.2,
											delay: 1.2,
											ease,
										}}
									/>
									<path
										d='M96 205H110V225H96V205ZM190 205H204V225H190V205Z'
										fill='#8E927B'
									/>
									<path
										d='M20 255H280'
										stroke='#68765F'
										strokeWidth='2'
									/>
									<path
										d='M35 255V225M265 255V225'
										stroke='#68765F'
										strokeWidth='2'
									/>
									<circle
										cx='150'
										cy='65'
										r='22'
										fill='#C8BDAA'
									/>
									<path
										d='M25 275C75 260 110 275 150 275C190 275 225 260 275 275'
										stroke='#8E927B'
										strokeWidth='2'
									/>
								</motion.svg>
							</div>

							{/* Orbiting point */}
							{!shouldReduceMotion && (
								<motion.div
									animate={{ rotate: 360 }}
									transition={{
										duration: 14,
										repeat: Infinity,
										ease: 'linear',
									}}
									className='absolute inset-[8%]'
								>
									<div className='absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-shell bg-primary shadow-sm' />
								</motion.div>
							)}
						</motion.div>

						{/* Right standards */}
						<div className='flex flex-col gap-12 sm:gap-16'>
							{[standards[2], standards[3]].map((item, index) => (
								<motion.div
									key={item.title}
									initial={{
										opacity: 0,
										x: shouldReduceMotion ? 0 : 35,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.8,
										delay: shouldReduceMotion
											? 0
											: index * 0.15,
										ease,
									}}
									className='group flex gap-5 sm:gap-6'
								>
									<div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-shell'>
										{icons[index + 2]}
									</div>

									<div className='max-w-[280px]'>
										<h3 className='font-display text-2xl text-primary sm:text-3xl'>
											{item.title}
										</h3>
										<p className='mt-3 text-sm leading-7 text-primary/55 sm:text-base'>
											{item.description}
										</p>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</div>

				{/* Local character statement */}
				<motion.div
					initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.8, delay: 0.2, ease }}
					className='mx-auto mt-20 max-w-3xl border-t border-primary/15 pt-8 text-center sm:mt-28'
				>
					<p className='font-display text-2xl leading-relaxed text-primary/75 sm:text-3xl'>
						{t('statement')}
					</p>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default OurResortsStandards;
