'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
	{ key: 'jobs', value: 3400, suffix: '+' },
	{ key: 'schoolTrainings', value: 1500, suffix: '+' },
	{ key: 'empowermentHours', value: 4200, suffix: '+' },
];

function CountUp({
	value,
	suffix,
	active,
	reducedMotion,
}: {
	value: number;
	suffix: string;
	active: boolean;
	reducedMotion: boolean;
}) {
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!active || reducedMotion) return;

		let frame = 0;
		let startTime: number | null = null;
		const duration = 1800;

		const animate = (time: number) => {
			if (startTime === null) startTime = time;

			const progress = Math.min((time - startTime) / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 4);

			setCount(Math.round(eased * value));

			if (progress < 1) {
				frame = requestAnimationFrame(animate);
			}
		};

		frame = requestAnimationFrame(animate);

		return () => cancelAnimationFrame(frame);
	}, [active, reducedMotion, value]);

	const displayedCount = reducedMotion || !active ? value : count;

	return (
		<>
			{displayedCount.toLocaleString('en-US')}
			{suffix}
		</>
	);
}

const SustainabilityJobs = () => {
	const t = useTranslations('Sustainability.jobs');
	const shouldReduceMotion = useReducedMotion() ?? false;
	const sectionRef = useRef<HTMLDivElement>(null);
	const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

	return (
		<section
			ref={sectionRef}
			className='relative overflow-hidden bg-primary py-24 text-shell sm:py-28 lg:py-36'
		>
			<Wrapper>
				<div className='grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24'>
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='max-w-lg'
					>
						<span className='mb-8 block h-px w-10 bg-shell/50' />

						<h2 className='font-display text-4xl leading-[1.12] sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-md text-base leading-8 text-shell/70 sm:text-lg'>
							{t('description')}
						</p>

						<motion.div
							initial={
								shouldReduceMotion
									? false
									: { opacity: 0, scaleX: 0 }
							}
							whileInView={{ opacity: 1, scaleX: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 1, delay: 0.3, ease }}
							className='mt-12 h-px w-full origin-left bg-shell/20'
						/>
					</motion.div>

					<div className='relative'>
						<div className='absolute -right-20 -top-16 h-64 w-64 rounded-full border border-shell/10' />
						<div className='absolute -right-8 -top-4 h-40 w-40 rounded-full border border-shell/10' />

						<div className='relative grid gap-0 sm:grid-cols-2'>
							{stats.map((stat, index) => (
								<motion.div
									key={stat.key}
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, y: 30 }
									}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.8,
										delay: shouldReduceMotion
											? 0
											: index * 0.15,
										ease,
									}}
									className={`relative flex min-h-[210px] flex-col justify-between border-shell/20 py-7 sm:min-h-[240px] sm:px-7 ${
										index === 0
											? 'border-b sm:border-r'
											: index === 1
												? 'border-b'
												: 'sm:col-span-2 sm:border-t'
									} ${index === 2 ? 'sm:py-9' : ''}`}
								>
									<span className='text-xs uppercase tracking-[0.2em] text-shell/50'>
										{t(`stats.${stat.key}.label`)}
									</span>

									<div className='mt-8'>
										<div className='font-display text-6xl leading-none tracking-tight sm:text-7xl lg:text-8xl'>
											<CountUp
												value={stat.value}
												suffix={stat.suffix}
												active={isInView}
												reducedMotion={
													shouldReduceMotion
												}
											/>
										</div>

										<p className='mt-4 max-w-xs text-sm leading-6 text-shell/65'>
											{t(`stats.${stat.key}.description`)}
										</p>
									</div>

									<span className='absolute right-7 top-7 h-2 w-2 rounded-full bg-shell/45' />
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default SustainabilityJobs;
