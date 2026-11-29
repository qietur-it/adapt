'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

type CountUpStatProps = {
	target: number;
	suffix?: string;
	label: string;
	index: number;
};

const CountUpStat = ({
	target,
	suffix = '',
	label,
	index,
}: CountUpStatProps) => {
	const [count, setCount] = useState(0);
	const statRef = useRef<HTMLDivElement>(null);
	const hasAnimated = useRef(false);
	const shouldReduceMotion = useReducedMotion();

	useEffect(() => {
		const element = statRef.current;

		if (!element) return;

		let animationFrame = 0;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting || hasAnimated.current) return;

				hasAnimated.current = true;
				observer.disconnect();

				if (shouldReduceMotion) {
					setCount(target);
					return;
				}

				const duration = 2000;
				const startTime = performance.now();

				const animateCount = (currentTime: number) => {
					const elapsed = currentTime - startTime;
					const progress = Math.min(elapsed / duration, 1);

					// Smooth ease-out animation
					const easedProgress = 1 - Math.pow(1 - progress, 4);

					setCount(
						progress === 1
							? target
							: Math.floor(easedProgress * target),
					);

					if (progress < 1) {
						animationFrame = requestAnimationFrame(animateCount);
					}
				};

				animationFrame = requestAnimationFrame(animateCount);
			},
			{ threshold: 0.4 },
		);

		observer.observe(element);

		return () => {
			observer.disconnect();
			cancelAnimationFrame(animationFrame);
		};
	}, [target, shouldReduceMotion]);

	const formattedCount = count.toLocaleString('en-US');

	return (
		<motion.div
			ref={statRef}
			initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.3 }}
			transition={{
				duration: 0.7,
				delay: index * 0.12,
				ease,
			}}
			className='flex flex-col items-center justify-center px-3 py-5 text-center sm:px-5 md:py-3'
		>
			<div className='font-display text-4xl leading-none tracking-tight text-primary sm:text-5xl lg:text-6xl'>
				{formattedCount}
				{suffix}
			</div>

			<p className='mt-4 text-[10px] uppercase tracking-[0.2em] text-primary/60 sm:text-xs'>
				{label}
			</p>
		</motion.div>
	);
};

const HomeAtGlance = () => {
	const t = useTranslations('Home.glance');
	const shouldReduceMotion = useReducedMotion();

	const stats = [
		{
			target: 5,
			suffix: '',
			label: t('resorts'),
		},
		{
			target: 240,
			suffix: '+',
			label: t('rooms'),
		},
		{
			target: 3600,
			suffix: '+',
			label: t('jobs'),
		},
		{
			target: 2009,
			suffix: '',
			label: t('founded'),
		},
	];

	return (
		<section className='relative isolate overflow-hidden bg-shell py-12 sm:py-14 md:py-16'>
			{/* Subtle background texture */}
			<div className='pointer-events-none absolute inset-0 -z-10'>
				<div
					className='absolute inset-0 opacity-[0.025]'
					style={{
						backgroundImage:
							'linear-gradient(#263B30 1px, transparent 1px), linear-gradient(90deg, #263B30 1px, transparent 1px)',
						backgroundSize: '65px 65px',
					}}
				/>

				<div className='absolute -right-24 -top-40 h-80 w-80 rounded-full border border-primary/[0.06]' />
				<div className='absolute -bottom-48 -left-24 h-80 w-80 rounded-full border border-primary/[0.06]' />
			</div>

			<Wrapper>
				{/* Heading */}
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, ease }}
					className='mb-10 flex flex-col items-center text-center sm:mb-12'
				>
					<motion.div
						initial={shouldReduceMotion ? false : { width: 0 }}
						whileInView={{ width: 48 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2, ease }}
						className='mb-6 h-px bg-primary/60'
					/>

					<h2 className='font-display text-3xl leading-tight text-primary sm:text-4xl md:text-5xl'>
						{t('title')}
					</h2>
				</motion.div>

				{/* Statistics */}
				<div className='grid grid-cols-2 divide-x divide-y divide-primary/15 md:grid-cols-4 md:divide-y-0'>
					{stats.map((stat, index) => (
						<CountUpStat
							key={stat.label}
							target={stat.target}
							suffix={stat.suffix}
							label={stat.label}
							index={index}
						/>
					))}
				</div>
			</Wrapper>
		</section>
	);
};

export default HomeAtGlance;
