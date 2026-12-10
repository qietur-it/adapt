'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';
import heroPool from '@/public/images/facility-owners/hero-pool.webp';
import heroArch from '@/public/images/facility-owners/hero-arch.webp';

const ease = [0.22, 1, 0.36, 1] as const;

const HotelOwnersHero = () => {
	const t = useTranslations('HotelOwners.hero');
	const reduceMotion = useReducedMotion();

	return (
		<section className='relative isolate flex min-h-[35svh] flex-col justify-end overflow-hidden bg-shell text-primary sm:min-h-[40svh]'>
			{/* Architectural background details */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0'
			>
				<div className='absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#574632_1px,transparent_1px),linear-gradient(to_bottom,#574632_1px,transparent_1px)] [background-size:64px_64px]' />

				<div className='absolute -right-20 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full border border-primary/[0.08] sm:right-[5%] sm:h-[38rem] sm:w-[38rem]' />

				<div className='absolute -right-4 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-primary/[0.08] sm:right-[10%] sm:h-[30rem] sm:w-[30rem]' />
			</div>

			{/* Resort photography */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-y-0 end-0 hidden w-[55%] lg:block'
			>
				{/* Main photograph, dissolving into the page */}
				<motion.div
					initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.08 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1.6, ease }}
					className='absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_40%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_40%)]'
				>
					<Image
						src={heroPool}
						alt=''
						fill
						placeholder='blur'
						sizes='55vw'
						className='object-cover'
					/>

					{/* Warm grade so the photo sits within the brand palette */}
					<div className='absolute inset-0 bg-gradient-to-t from-[#3b3226]/55 via-[#C6AD88]/10 to-transparent mix-blend-multiply' />
				</motion.div>

				{/* Arched detail photograph with annotation */}
				<motion.div
					initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.1, delay: 0.45, ease }}
					className='absolute bottom-8 end-[7%] hidden flex-col items-end gap-4 lg:flex'
				>
					<div className='relative h-44 w-32 overflow-hidden rounded-t-full border-4 border-shell shadow-2xl xl:h-52 xl:w-36'>
						<Image
							src={heroArch}
							alt=''
							fill
							placeholder='blur'
							sizes='144px'
							className='object-cover'
						/>
					</div>

					<div className='flex items-center gap-3'>
						<span className='h-px w-8 bg-shell/70' />
						<span className='text-[9px] uppercase tracking-[0.22em] text-shell'>
							{t('visualLabel')}
						</span>
					</div>
				</motion.div>
			</div>

			{/* Hero content */}
			<Wrapper className='relative z-10 mt-auto w-full pb-12 pt-32 sm:pb-14 sm:pt-36 lg:pb-16'>
				<motion.div
					initial='hidden'
					animate='visible'
					className='max-w-2xl'
				>
					<motion.div
						variants={{
							hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
							visible: {
								opacity: 1,
								y: 0,
								transition: { duration: 0.8, ease },
							},
						}}
						className='mb-6 flex items-center gap-3'
					>
						<span className='h-px w-1/3 bg-primary/50' />
					</motion.div>

					<motion.h1
						variants={{
							hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
							visible: {
								opacity: 1,
								y: 0,
								transition: { duration: 0.9, delay: 0.1, ease },
							},
						}}
						className='max-w-xl font-display text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]'
					>
						{t('title')}
					</motion.h1>

					<motion.p
						variants={{
							hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
							visible: {
								opacity: 1,
								y: 0,
								transition: { duration: 0.9, delay: 0.2, ease },
							},
						}}
						className='mt-5 max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'
					>
						{t('description')}
					</motion.p>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default HotelOwnersHero;
