'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import { Link } from '@/i18n/navigation';
import devBlueprint from '@/public/images/facility-owners/dev-blueprint.webp';
import devBuild from '@/public/images/facility-owners/dev-build.webp';
import devFinished from '@/public/images/facility-owners/dev-finished.webp';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersNewDevelopment = () => {
	const t = useTranslations('HotelOwners.newDevelopment');
    const button = useTranslations('Buttons');
	const reduceMotion = useReducedMotion();

	return (
		<section className='relative isolate overflow-hidden bg-shell py-20 text-primary sm:py-24 lg:py-32'>
			{/* Blueprint-inspired background */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#574632_1px,transparent_1px),linear-gradient(to_bottom,#574632_1px,transparent_1px)] [background-size:64px_64px]'
			/>

			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-32 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-primary/[0.07]'
			/>

			<div
				aria-hidden='true'
				className='pointer-events-none absolute -left-12 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-primary/[0.07]'
			/>

			<Wrapper>
				<div className='grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16'>
					{/* Text content */}
					<motion.div
						initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.85, ease }}
						className='relative z-10'
					>
						<div className='mb-7 flex items-center gap-3'>
							<span className='h-px w-9 bg-primary/50' />
						</div>

						<h2 className='max-w-xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.8rem]'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
							{t('description')}
						</p>

						{/* CTA */}
						<Link
							href='/join-franchise'
							className='mt-6 group inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-transparent px-6 py-3 text-center text-xs uppercase tracking-[0.15em] text-primary transition-all duration-500 hover:bg-primary hover:text-shell sm:px-8 sm:text-sm'
						>
							<span>{button('apply-now')}</span>

							<span className='transition-transform duration-300 group-hover:translate-x-1'>
								→
							</span>
						</Link>
					</motion.div>

					{/* From plan to opening: layered photography */}
					<div className='relative mx-auto aspect-[1.15/1] w-full max-w-[620px]'>
						{/* Architectural guide */}
						<div
							aria-hidden='true'
							className='absolute inset-[8%] rounded-full border border-primary/10'
						/>

						{/* 01 — Plan */}
						<motion.figure
							initial={{ opacity: 0, rotate: 0, y: reduceMotion ? 0 : 24 }}
							whileInView={{ opacity: 1, rotate: -4, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 1, ease }}
							className='absolute start-0 top-[4%] aspect-[4/3] w-[58%] overflow-hidden bg-linen shadow-[0_20px_45px_-20px_rgba(60,48,32,0.4)]'
						>
							<Image
								src={devBlueprint}
								alt=''
								fill
								placeholder='blur'
								sizes='(min-width: 1024px) 340px, 58vw'
								className='object-cover sepia-[0.45] saturate-[0.8]'
							/>
						</motion.figure>

						{/* 02 — Build */}
						<motion.figure
							initial={{ opacity: 0, y: reduceMotion ? 0 : 32 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 1, delay: 0.2, ease }}
							className='absolute end-[4%] top-0 z-10 aspect-[3/4.2] w-[46%] overflow-hidden rounded-t-full border-[6px] border-shell shadow-[0_25px_50px_-20px_rgba(60,48,32,0.45)]'
						>
							<Image
								src={devBuild}
								alt=''
								fill
								placeholder='blur'
								sizes='(min-width: 1024px) 290px, 46vw'
								className='object-cover object-[30%_50%]'
							/>
						</motion.figure>

						{/* 03 — Open */}
						<motion.figure
							initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 1, delay: 0.4, ease }}
							className='absolute bottom-0 start-[18%] z-20 aspect-[4/3] w-[52%] overflow-hidden border-[6px] border-shell shadow-[0_30px_60px_-20px_rgba(60,48,32,0.5)]'
						>
							<Image
								src={devFinished}
								alt=''
								fill
								placeholder='blur'
								sizes='(min-width: 1024px) 320px, 52vw'
								className='object-cover'
							/>
						</motion.figure>
					</div>
				</div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersNewDevelopment;
