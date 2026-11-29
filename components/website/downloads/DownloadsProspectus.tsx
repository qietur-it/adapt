'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const fieldClass =
	'mt-2 w-full border border-primary/15 bg-linen px-4 py-3.5 text-sm text-primary outline-none transition placeholder:text-primary/35 focus:border-primary/60 focus:ring-2 focus:ring-primary/10';

const labelClass = 'block text-sm font-medium text-primary';

const DownloadsProspectus = () => {
	const t = useTranslations('Downloads.prospectus');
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
			const response = await fetch(
				'/api/downloads/franchise-prospectus',
				{
					method: 'POST',
					body: formData,
				},
			);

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
		<section className='bg-linen py-24 sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid items-start gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20'>
					{/* Section introduction */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='lg:sticky lg:top-32'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-md font-display text-4xl leading-[1.08] text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-7 max-w-md text-base leading-8 text-primary/70 sm:text-lg'>
							{t('description')}
						</p>

						<div className='mt-12 hidden border-t border-primary/15 pt-6 lg:block'>
							<span className='text-xs uppercase tracking-[0.2em] text-primary/45'>
								ADAPT / RESOURCE 01
							</span>
							<p className='mt-3 max-w-xs font-display text-2xl leading-snug text-primary/80'>
								{t('sideNote')}
							</p>
						</div>
					</motion.div>

					{/* Download interaction */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 28 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.9, ease }}
						className='border border-primary/10 bg-shell p-5 shadow-[0_20px_70px_rgba(35,45,35,0.06)] sm:p-8 lg:p-10'
					>
						<AnimatePresence mode='wait' initial={false}>
							{!formOpen ? (
								/* Initial download prompt */
								<motion.div
									key='prompt'
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, y: 15 }
									}
									animate={{ opacity: 1, y: 0 }}
									exit={
										shouldReduceMotion
											? undefined
											: { opacity: 0, y: -12 }
									}
									transition={{ duration: 0.4, ease }}
									className='flex min-h-[360px] flex-col items-start justify-center'
								>
									<div className='mb-9 flex h-16 w-16 items-center justify-center border border-primary/15 bg-linen'>
										<svg
											viewBox='0 0 24 24'
											fill='none'
											className='h-7 w-7 text-primary'
											aria-hidden='true'
										>
											<path
												d='M6 3.75H14L19 8.75V20.25H6V3.75Z'
												stroke='currentColor'
												strokeWidth='1.4'
												strokeLinejoin='round'
											/>
											<path
												d='M14 3.75V9H19M9 13H16M9 16.5H16'
												stroke='currentColor'
												strokeWidth='1.4'
												strokeLinecap='round'
												strokeLinejoin='round'
											/>
										</svg>
									</div>

									<span className='text-[10px] uppercase tracking-[0.2em] text-primary/45'>
										{t('resourceLabel')}
									</span>

									<h3 className='mt-3 max-w-lg font-display text-3xl leading-tight text-primary sm:text-4xl'>
										{t('formTitle')}
									</h3>

									<p className='mt-4 max-w-lg text-sm leading-7 text-primary/60 sm:text-base'>
										{t('formDescription')}
									</p>

									<button
										type='button'
										onClick={() => setFormOpen(true)}
										className='group mt-8 inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-primary px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary sm:text-xs'
									>
										<span>{t('requestButton')}</span>
										<span className='transition-transform duration-300 group-hover:translate-x-1'>
											→
										</span>
									</button>
								</motion.div>
							) : success ? (
								/* Animated success state */
								<motion.div
									key='success'
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, y: 20 }
									}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.65, ease }}
									className='flex min-h-[420px] flex-col items-start justify-center'
									role='status'
								>
									<div className='relative mb-9 flex h-20 w-20 items-center justify-center border border-primary/15 bg-linen'>
										{!shouldReduceMotion && (
											<motion.span
												initial={{
													scale: 0.5,
													opacity: 0,
												}}
												animate={{
													scale: 1,
													opacity: 1,
												}}
												transition={{
													duration: 0.7,
													ease,
												}}
												className='absolute inset-[-9px] border border-primary/15'
											/>
										)}

										<svg
											viewBox='0 0 48 48'
											fill='none'
											className='h-11 w-11 text-primary'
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
													duration: shouldReduceMotion
														? 0
														: 0.8,
													delay: shouldReduceMotion
														? 0
														: 0.3,
													ease,
												}}
											/>
										</svg>
									</div>

									<motion.span
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 8 }
										}
										animate={{ opacity: 1, y: 0 }}
										transition={{
											delay: shouldReduceMotion
												? 0
												: 0.35,
										}}
										className='text-[10px] uppercase tracking-[0.2em] text-primary/45'
									>
										{t('successLabel')}
									</motion.span>

									<motion.h3
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 12 }
										}
										animate={{ opacity: 1, y: 0 }}
										transition={{
											delay: shouldReduceMotion
												? 0
												: 0.45,
										}}
										className='mt-3 max-w-lg font-display text-3xl leading-tight text-primary sm:text-4xl'
									>
										{t('successTitle')}
									</motion.h3>

									<motion.p
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 12 }
										}
										animate={{ opacity: 1, y: 0 }}
										transition={{
											delay: shouldReduceMotion
												? 0
												: 0.55,
										}}
										className='mt-5 max-w-lg text-sm leading-7 text-primary/65 sm:text-base'
									>
										{t('successDescription')}
									</motion.p>

									{/* Email delivery illustration */}
									<motion.div
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 15 }
										}
										animate={{ opacity: 1, y: 0 }}
										transition={{
											delay: shouldReduceMotion ? 0 : 0.7,
										}}
										className='mt-9 flex w-full items-center gap-4 border-t border-primary/15 pt-6'
									>
										<div className='flex h-11 w-11 shrink-0 items-center justify-center border border-primary/15 bg-linen'>
											<svg
												viewBox='0 0 24 24'
												fill='none'
												className='h-5 w-5 text-primary'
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
										</div>

										<p className='text-xs leading-6 text-primary/60'>
											{t('emailReminder')}
										</p>
									</motion.div>
								</motion.div>
							) : (
								/* Request form */
								<motion.div
									key='form'
									initial={
										shouldReduceMotion
											? false
											: { opacity: 0, y: 20 }
									}
									animate={{ opacity: 1, y: 0 }}
									exit={
										shouldReduceMotion
											? undefined
											: { opacity: 0, y: -12 }
									}
									transition={{ duration: 0.45, ease }}
								>
									<div className='mb-8 flex items-start justify-between gap-5 border-b border-primary/15 pb-5'>
										<div>
											<span className='text-[10px] uppercase tracking-[0.2em] text-primary/45'>
												{t('resourceLabel')}
											</span>
											<h3 className='mt-3 font-display text-2xl text-primary sm:text-3xl'>
												{t('formTitle')}
											</h3>
											<p className='mt-3 text-sm leading-6 text-primary/55'>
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
											className='shrink-0 border border-primary/15 px-3 py-2 text-xs text-primary/60 transition-colors hover:border-primary hover:text-primary'
										>
											✕
										</button>
									</div>

									<form
										onSubmit={handleSubmit}
										className='space-y-6'
									>
										<div className='grid gap-5 sm:grid-cols-2'>
											<div>
												<label
													className={labelClass}
													htmlFor='prospectus-name'
												>
													{t('fields.name')}
												</label>
												<input
													className={fieldClass}
													id='prospectus-name'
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
													htmlFor='prospectus-phone'
												>
													{t('fields.phone')}
												</label>
												<input
													className={fieldClass}
													id='prospectus-phone'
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
													htmlFor='prospectus-email'
												>
													{t('fields.email')}
												</label>
												<input
													className={fieldClass}
													id='prospectus-email'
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
													htmlFor='prospectus-confirm-email'
												>
													{t('fields.confirmEmail')}
												</label>
												<input
													className={fieldClass}
													id='prospectus-confirm-email'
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
											value='franchise-prospectus'
										/>

										{error && (
											<p
												className='border border-red-800/20 bg-red-800/5 px-4 py-3 text-sm text-red-900'
												role='alert'
											>
												{error}
											</p>
										)}

										<div className='border-t border-primary/15 pt-6'>
											<p className='mb-6 text-xs leading-6 text-primary/50'>
												{t('privacyNote')}
											</p>

											<button
												type='submit'
												disabled={submitting}
												className='group inline-flex min-h-12 w-full items-center justify-center gap-4 border border-primary bg-primary px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-xs'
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
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default DownloadsProspectus;
