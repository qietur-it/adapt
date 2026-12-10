'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import { Link } from '@/i18n/navigation';
import reqLocation from '@/public/images/facility-owners/req-location.webp';
import reqProperty from '@/public/images/facility-owners/req-property.webp';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersRequirements = () => {
	const t = useTranslations('HotelOwners.requirements');
    const button = useTranslations('Buttons');
	const shouldReduceMotion = useReducedMotion();

	const reveal = {
		hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 32 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease },
		},
	};

	return (
		<section className='relative overflow-hidden bg-linen py-24 sm:py-32 lg:py-36'>
			<Wrapper>
				<div className='grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'>
					{/* Text */}
					<motion.div
						variants={reveal}
						initial='hidden'
						whileInView='visible'
						viewport={{ once: true, amount: 0.3 }}
						className='relative z-10 max-w-xl'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='font-display text-4xl leading-[1.12] tracking-tight text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-lg text-base leading-8 text-primary/65 sm:text-lg sm:leading-9'>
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

					{/* Location and property: circular photography */}
					<motion.div
						initial={{
							opacity: 0,
							scale: shouldReduceMotion ? 1 : 0.94,
						}}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1.1, ease }}
						className='relative mx-auto aspect-[1.1/1] w-full max-w-[620px]'
					>
						{/* Orbital rings */}
						<div className='absolute left-1/2 top-1/2 aspect-square h-[98%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15' />
						<div className='absolute left-1/2 top-1/2 aspect-square h-[91%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10' />

						{/* Location photograph */}
						<div className='absolute left-1/2 top-1/2 aspect-square h-[84%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#d4c9b7]'>
							<motion.div
								initial={{ scale: shouldReduceMotion ? 1 : 1.15 }}
								whileInView={{ scale: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 1.8, ease }}
								className='absolute inset-0'
							>
								<Image
									src={reqLocation}
									alt=''
									fill
									placeholder='blur'
									sizes='(min-width: 1024px) 480px, 80vw'
									className='object-cover'
								/>
							</motion.div>

							{/* Warm grade and inner ring */}
							<div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#3b3226]/35' />
							<div className='absolute inset-[6%] rounded-full border border-shell/40' />
						</div>

						{/* Property inset */}
						<motion.div
							initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.9, delay: 0.4, ease }}
							className='absolute end-0 top-[4%] w-[30%]'
						>
							<div className='relative aspect-square w-full overflow-hidden rounded-full border-[6px] border-linen shadow-[0_20px_45px_-18px_rgba(60,48,32,0.5)]'>
								<Image
									src={reqProperty}
									alt=''
									fill
									placeholder='blur'
									sizes='(min-width: 1024px) 190px, 30vw'
									className='object-cover'
								/>
							</div>
						</motion.div>

						{/* Location marker */}
						<motion.div
							initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.9, delay: 0.55, ease }}
							className='absolute bottom-[12%] start-[3%]'
						>
							<span className='flex h-14 w-14 items-center justify-center rounded-full border-4 border-linen bg-primary shadow-lg sm:h-[4.5rem] sm:w-[4.5rem]'>
								<svg
									viewBox='0 0 24 24'
									className='h-5 w-5 text-shell'
									fill='none'
									stroke='currentColor'
									strokeWidth='1.2'
									aria-hidden='true'
								>
									<path d='M12 3V21M3 12H21' />
									<circle cx='12' cy='12' r='8' />
								</svg>
							</span>
						</motion.div>

						{/* Fine architectural guide lines */}
						<div className='absolute bottom-[3%] left-1/2 h-[10%] w-px bg-primary/20' />
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersRequirements;
