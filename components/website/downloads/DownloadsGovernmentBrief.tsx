'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const fieldClass =
	'mt-2 w-full border border-primary/15 bg-shell px-4 py-3.5 text-sm text-primary outline-none transition placeholder:text-primary/35 focus:border-primary/60 focus:ring-2 focus:ring-primary/10';

const labelClass = 'block text-sm font-medium text-primary';

const DownloadsGovernmentBrief = () => {
	const t = useTranslations('Downloads.governmentBrief');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const [formOpen, setFormOpen] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);

		const email = String(formData.get('email') || '')
			.trim()
			.toLowerCase();
		const confirmEmail = String(formData.get('confirmEmail') || '')
			.trim()
			.toLowerCase();

		if (email !== confirmEmail) {
			setError(t('emailMismatch'));
			return;
		}

		setSubmitting(true);
		setError('');

		try {
			const response = await fetch('/api/downloads/government-brief', {
				method: 'POST',
				body: formData,
			});

			if (!response.ok) {
				throw new Error('Request failed');
			}

			setSuccess(true);
		} catch {
			setError(t('error'));
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<section className='relative overflow-hidden bg-primary py-24 text-shell sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20'>
					{/* Briefing document visual */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, x: -24 }
						}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.9, ease }}
						className='relative mx-auto w-full max-w-md lg:mx-0'
					>
						<div className='relative aspect-[4/4.5] border border-shell/20 p-5 sm:p-8'>
							<div className='absolute inset-4 border border-shell/10 sm:inset-6' />

							<div className='relative flex h-full flex-col border border-shell/15 bg-shell p-6 text-primary sm:p-9'>
								<div className='flex items-center justify-between border-b border-primary/15 pb-5'>
									<span className='text-[9px] uppercase tracking-[0.2em] text-primary/60'>
										ADAPT / PUBLIC PARTNERSHIPS
									</span>
									<span className='text-[9px] text-primary/40'>
										02
									</span>
								</div>

								<div className='my-auto'>
									<span className='mb-6 block h-px w-10 bg-primary/50' />

									<span className='text-[9px] uppercase tracking-[0.2em] text-primary/50'>
										{t('documentLabel')}
									</span>

									<h3 className='mt-4 max-w-xs font-display text-4xl leading-[1.05] sm:text-5xl'>
										Government
										<br />
										Partnership
										<br />
										Brief
									</h3>

									<div className='mt-8 space-y-3'>
										<div className='h-px w-full bg-primary/15' />
										<div className='h-1.5 w-[80%] bg-primary/15' />
										<div className='h-1.5 w-[65%] bg-primary/15' />
									</div>
								</div>

								<div className='flex items-end justify-between border-t border-primary/15 pt-5'>
									<span className='text-[9px] uppercase tracking-[0.2em] text-primary/50'>
										ADAPT RESORTS
									</span>
									<span className='font-display text-2xl text-primary/40'>
										A.
									</span>
								</div>
							</div>

							{/* Floating document annotation */}
							<motion.div
								animate={
									shouldReduceMotion
										? undefined
										: { y: [0, -6, 0] }
								}
								transition={{
									duration: 5,
									repeat: Infinity,
									ease: 'easeInOut',
								}}
								className='absolute -right-3 top-[18%] border border-shell/20 bg-primary px-4 py-3 sm:-right-6 sm:px-5'
							>
								<span className='block text-[8px] uppercase tracking-[0.2em] text-shell/50'>
									DOCUMENT
								</span>
								<span className='mt-1 block font-display text-sm text-shell sm:text-base'>
									{t('documentType')}
								</span>
							</motion.div>
						</div>
					</motion.div>

					{/* Section content and form */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.8, ease }}
						className='min-w-0'
					>
						<span className='mb-8 block h-px w-10 bg-shell/50' />

						<h2 className='max-w-xl font-display text-4xl leading-[1.08] text-shell sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-xl text-base leading-8 text-shell/70 sm:text-lg'>
							{t('description')}
						</p>

						<div className='mt-12 border-t border-shell/20 pt-8'>
							<AnimatePresence mode='wait' initial={false}>
								{!formOpen ? (
									<motion.div
										key='prompt'
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 12 }
										}
										animate={{ opacity: 1, y: 0 }}
										exit={
											shouldReduceMotion
												? undefined
												: { opacity: 0, y: -10 }
										}
										transition={{ duration: 0.4, ease }}
									>
										<span className='text-[10px] uppercase tracking-[0.2em] text-shell/45'>
											{t('resourceLabel')}
										</span>

										<p className='mt-3 max-w-md font-display text-2xl leading-snug text-shell sm:text-3xl'>
											{t('prompt')}
										</p>

										<button
											type='button'
											onClick={() => setFormOpen(true)}
											className='group mt-8 inline-flex min-h-12 items-center justify-center gap-4 border border-shell bg-shell px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-primary transition-all duration-500 hover:bg-transparent hover:text-shell sm:text-xs'
										>
											<span>{t('requestButton')}</span>
											<span className='transition-transform duration-300 group-hover:translate-x-1'>
												→
											</span>
										</button>
									</motion.div>
								) : success ? (
									<motion.div
										key='success'
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 18 }
										}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.65, ease }}
										className='py-8'
										role='status'
									>
										<div className='relative mb-8 flex h-16 w-16 items-center justify-center border border-shell/30'>
											<motion.span
												initial={
													shouldReduceMotion
														? false
														: {
																scale: 0.5,
																opacity: 0,
															}
												}
												animate={{
													scale: 1,
													opacity: 1,
												}}
												transition={{
													duration: 0.6,
													ease,
												}}
												className='absolute inset-[-8px] border border-shell/20'
											/>

											<svg
												viewBox='0 0 48 48'
												fill='none'
												className='h-9 w-9 text-shell'
												aria-hidden='true'
											>
												<motion.path
													d='M10 25L20 34L39 14'
													stroke='currentColor'
													strokeWidth='2'
													strokeLinecap='round'
													strokeLinejoin='round'
													initial={
														shouldReduceMotion
															? false
															: { pathLength: 0 }
													}
													animate={{ pathLength: 1 }}
													transition={{
														duration:
															shouldReduceMotion
																? 0
																: 0.8,
														delay: shouldReduceMotion
															? 0
															: 0.25,
														ease,
													}}
												/>
											</svg>
										</div>

										<span className='text-[10px] uppercase tracking-[0.2em] text-shell/50'>
											{t('successLabel')}
										</span>

										<h3 className='mt-3 max-w-lg font-display text-3xl leading-tight text-shell sm:text-4xl'>
											{t('successTitle')}
										</h3>

										<p className='mt-5 max-w-lg text-sm leading-7 text-shell/65 sm:text-base'>
											{t('successDescription')}
										</p>

										<div className='mt-8 flex items-center gap-4 border-t border-shell/20 pt-6'>
											<svg
												viewBox='0 0 24 24'
												fill='none'
												className='h-5 w-5 shrink-0 text-shell/70'
												aria-hidden='true'
											>
												<path
													d='M3 6.75H21V18.25H3V6.75Z'
													stroke='currentColor'
													strokeWidth='1.4'
												/>
												<path
													d='M3.5 7.25L12 13.5L20.5 7.25'
													stroke='currentColor'
													strokeWidth='1.4'
													strokeLinecap='round'
													strokeLinejoin='round'
												/>
											</svg>
											<p className='text-xs leading-6 text-shell/60'>
												{t('emailReminder')}
											</p>
										</div>
									</motion.div>
								) : (
									<motion.div
										key='form'
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 18 }
										}
										animate={{ opacity: 1, y: 0 }}
										exit={
											shouldReduceMotion
												? undefined
												: { opacity: 0, y: -10 }
										}
										transition={{ duration: 0.45, ease }}
									>
										<div className='mb-7 flex items-start justify-between gap-4'>
											<div>
												<span className='text-[10px] uppercase tracking-[0.2em] text-shell/45'>
													{t('resourceLabel')}
												</span>
												<h3 className='mt-3 font-display text-2xl text-shell sm:text-3xl'>
													{t('formTitle')}
												</h3>
												<p className='mt-3 text-sm leading-6 text-shell/60'>
													{t('formDescription')}
												</p>
											</div>

											<button
												type='button'
												onClick={() => {
													setFormOpen(false);
													setError('');
												}}
												aria-label={t('closeForm')}
												className='shrink-0 border border-shell/25 px-3 py-2 text-xs text-shell/70 transition-colors hover:border-shell hover:text-shell'
											>
												✕
											</button>
										</div>

										<form
											onSubmit={handleSubmit}
											className='space-y-5'
										>
											<div className='grid gap-5 sm:grid-cols-2'>
												<div>
													<label
														className={labelClass}
														htmlFor='government-name'
													>
														{t('fields.name')}
													</label>
													<input
														className={fieldClass}
														id='government-name'
														name='name'
														type='text'
														autoComplete='name'
														placeholder={t(
															'placeholders.name',
														)}
														required
													/>
												</div>

												<div>
													<label
														className={labelClass}
														htmlFor='government-phone'
													>
														{t('fields.phone')}
													</label>
													<input
														className={fieldClass}
														id='government-phone'
														name='phone'
														type='tel'
														autoComplete='tel'
														placeholder={t(
															'placeholders.phone',
														)}
														required
													/>
												</div>
											</div>

											<div className='grid gap-5 sm:grid-cols-2'>
												<div>
													<label
														className={labelClass}
														htmlFor='government-email'
													>
														{t('fields.email')}
													</label>
													<input
														className={fieldClass}
														id='government-email'
														name='email'
														type='email'
														autoComplete='email'
														placeholder={t(
															'placeholders.email',
														)}
														required
													/>
												</div>

												<div>
													<label
														className={labelClass}
														htmlFor='government-confirm-email'
													>
														{t(
															'fields.confirmEmail',
														)}
													</label>
													<input
														className={fieldClass}
														id='government-confirm-email'
														name='confirmEmail'
														type='email'
														autoComplete='off'
														placeholder={t(
															'placeholders.confirmEmail',
														)}
														required
													/>
												</div>
											</div>

											<input
												type='hidden'
												name='document'
												value='government-partnership-brief'
											/>

											{error && (
												<p
													className='border border-red-200/30 bg-red-950/20 px-4 py-3 text-sm text-shell'
													role='alert'
												>
													{error}
												</p>
											)}

											<div className='border-t border-shell/20 pt-6'>
												<p className='mb-6 text-xs leading-6 text-shell/50'>
													{t('privacyNote')}
												</p>

												<button
													type='submit'
													disabled={submitting}
													className='group inline-flex min-h-12 w-full items-center justify-center gap-4 border border-shell bg-shell px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-primary transition-all duration-500 hover:bg-transparent hover:text-shell disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-xs'
												>
													<span>
														{submitting
															? t('submitting')
															: t('submit')}
													</span>
													{!submitting && (
														<span className='transition-transform duration-300 group-hover:translate-x-1'>
															→
														</span>
													)}
												</button>
											</div>
										</form>
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default DownloadsGovernmentBrief;
