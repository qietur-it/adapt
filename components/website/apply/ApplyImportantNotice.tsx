'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Link from 'next/link';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const ApplyImportantNotice = () => {
	const t = useTranslations('Apply.importantNotice');
	const shouldReduceMotion = useReducedMotion() ?? false;

	return (
		<section className='relative overflow-hidden bg-shell py-20 sm:py-24 lg:py-28'>
			<Wrapper>
				<motion.div
					initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.8, ease }}
					className='grid gap-10 border-t border-primary/20 pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:pt-14'
				>
					<div>
						<span className='mb-7 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-sm font-display text-3xl leading-tight text-primary sm:text-4xl'>
							{t('title')}
						</h2>
					</div>

					<div className='max-w-3xl'>
						<div className='flex items-start gap-5'>
							<div className='flex h-11 w-11 shrink-0 items-center justify-center border border-primary/20 text-primary'>
								<svg
									viewBox='0 0 24 24'
									fill='none'
									className='h-5 w-5'
									aria-hidden='true'
								>
									<path
										d='M12 8V12M12 16H12.01M10.3 3.86L1.82 18.14A2 2 0 003.53 21H20.47A2 2 0 0022.18 18.14L13.7 3.86A2 2 0 0010.3 3.86Z'
										stroke='currentColor'
										strokeWidth='1.5'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
								</svg>
							</div>

							<div>
								<h3 className='font-display text-xl text-primary sm:text-2xl'>
									{t('noticeTitle')}
								</h3>

								<p className='mt-4 text-sm leading-7 text-primary/70 sm:text-base sm:leading-8'>
									{t('description')}
								</p>

								<Link
									href='/franchise-disclaimer'
									className='group mt-8 inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-primary px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary sm:text-xs'
								>
									<span>{t('link')}</span>

									<span className='transition-transform duration-300 group-hover:translate-x-1'>
										→
									</span>
								</Link>
							</div>
						</div>
					</div>
				</motion.div>
			</Wrapper>
		</section>
	);
};

export default ApplyImportantNotice;
