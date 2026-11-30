'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const ease = [0.22, 1, 0.36, 1] as const;

const DownloadsApplicationChecklist = () => {
	const t = useTranslations('Downloads.applicationChecklist');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const [formOpen, setFormOpen] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setError('');

		const form = event.currentTarget;
		const formData = new FormData(form);

		const email = String(formData.get('email') ?? '');
		const confirmEmail = String(formData.get('confirmEmail') ?? '');

		if (email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase()) {
			setError(t('emailMismatch'));
			return;
		}

		setIsSubmitting(true);

		try {
			const response = await fetch(
				'/api/downloads/application-checklist',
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
			setIsSubmitting(false);
		}
	};

	const fieldClass =
		'mt-2 w-full border border-primary/15 bg-linen px-4 py-3.5 text-sm text-primary outline-none transition placeholder:text-primary/35 focus:border-primary/60 focus:ring-2 focus:ring-primary/10';

	const labelClass =
		'text-[10px] uppercase tracking-[0.15em] text-primary/65';

	return (
		<section className='overflow-hidden bg-linen py-20 sm:py-24 lg:py-32'>
			<Wrapper>
				<div className='grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24'>
					{/* Checklist document */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 35 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.9, ease }}
						className='relative'
					>
						<div className='relative mx-auto max-w-md lg:mx-0'>
							<div className='absolute -right-5 top-8 h-full w-full border border-primary/15 sm:-right-8 sm:top-10' />

							<div className='relative bg-shell p-7 shadow-[0_25px_70px_rgba(40,35,25,0.08)] sm:p-10'>
								<div className='flex items-center justify-between border-b border-primary/15 pb-5'>
									<span className='text-[9px] uppercase tracking-[0.2em] text-primary/60'>
										{t('documentLabel')}
									</span>
									<span className='text-[9px] tracking-[0.15em] text-primary/45'>
										{t('documentNumber')}
									</span>
								</div>

								<div className='py-10'>
									<span className='mb-4 block h-px w-10 bg-primary/50' />

									<p className='font-display text-3xl leading-[1.15] text-primary sm:text-4xl'>
										{t('documentTitle')}
									</p>

									<p className='mt-4 max-w-xs text-sm leading-7 text-primary/60'>
										{t('documentDescription')}
									</p>
								</div>

								<div className='space-y-0 border-t border-primary/15'>
									{(
										[
											'itemOne',
											'itemTwo',
											'itemThree',
											'itemFour',
										] as const
									).map((item, index) => (
										<div
											key={item}
											className='flex items-center gap-4 border-b border-primary/10 py-4'
										>
											<span className='flex size-5 shrink-0 items-center justify-center border border-primary/30'>
												<svg
													viewBox='0 0 12 12'
													fill='none'
													className='size-3'
													aria-hidden='true'
												>
													<path
														d='M2 6.2L4.6 8.5L10 3'
														stroke='currentColor'
														strokeWidth='1'
														strokeLinecap='square'
													/>
												</svg>
											</span>

											<span className='text-xs leading-5 text-primary/75'>
												{t(`checklist.${item}`)}
											</span>
										</div>
									))}
								</div>

								<div className='mt-8 flex items-end justify-between'>
									<span className='text-[9px] uppercase tracking-[0.18em] text-primary/45'>
										{t('documentFooter')}
									</span>

									<svg
										viewBox='0 0 48 48'
										fill='none'
										className='size-10 text-primary/25'
										aria-hidden='true'
									>
										<path
											d='M24 2V46M2 24H46M8.5 8.5L39.5 39.5M39.5 8.5L8.5 39.5'
											stroke='currentColor'
											strokeWidth='0.7'
										/>
										<circle
											cx='24'
											cy='24'
											r='11'
											stroke='currentColor'
											strokeWidth='0.7'
										/>
									</svg>
								</div>
							</div>
						</div>
					</motion.div>

					{/* Section content and request form */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 35 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.9, delay: 0.12, ease }}
						className='lg:py-6'
					>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-xl font-display text-4xl leading-[1.12] text-primary sm:text-5xl lg:text-6xl'>
							{t('title')}
						</h2>

						<p className='mt-6 max-w-lg text-sm leading-7 text-primary/65 sm:text-base sm:leading-8'>
							{t('description')}
						</p>

						<div className='mt-10 border-t border-primary/15 pt-7'>
							<AnimatePresence mode='wait' initial={false}>
								{!formOpen && !success && (
									<motion.div
										key='request-prompt'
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
										transition={{ duration: 0.35, ease }}
									>
										<p className='text-[10px] uppercase tracking-[0.18em] text-primary/50'>
											{t('resourceLabel')}
										</p>

										<p className='mt-3 max-w-md text-sm leading-7 text-primary/65'>
											{t('prompt')}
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
								)}

								{formOpen && !success && (
									<motion.div
										key='request-form'
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 18 }
										}
										animate={{ opacity: 1, y: 0 }}
										exit={
											shouldReduceMotion
												? undefined
												: { opacity: 0, y: -12 }
										}
										transition={{ duration: 0.45, ease }}
									>
										<div className='flex items-start justify-between gap-6'>
											<div>
												<p className='text-[10px] uppercase tracking-[0.18em] text-primary/50'>
													{t('resourceLabel')}
												</p>
												<h3 className='mt-3 font-display text-2xl text-primary sm:text-3xl'>
													{t('formTitle')}
												</h3>
												<p className='mt-3 max-w-md text-sm leading-7 text-primary/60'>
													{t('formDescription')}
												</p>
											</div>

											<button
												type='button'
												onClick={() =>
													setFormOpen(false)
												}
												aria-label={t('closeForm')}
												className='shrink-0 border-b border-primary/40 pb-1 text-[9px] uppercase tracking-[0.14em] text-primary/60 transition-colors hover:text-primary'
											>
												{t('closeForm')}
											</button>
										</div>

										<form
											onSubmit={handleSubmit}
											className='mt-8 space-y-5'
										>
											<input
												type='hidden'
												name='document'
												value='application-checklist'
											/>

											<div className='grid gap-5 sm:grid-cols-2'>
												<label className='block'>
													<span
														className={labelClass}
													>
														{t('fields.name')}
													</span>
													<input
														required
														name='name'
														autoComplete='name'
														placeholder={t(
															'placeholders.name',
														)}
														className={fieldClass}
													/>
												</label>

												<label className='block'>
													<span
														className={labelClass}
													>
														{t('fields.phone')}
													</span>
													<input
														required
														type='tel'
														name='phone'
														autoComplete='tel'
														placeholder={t(
															'placeholders.phone',
														)}
														className={fieldClass}
													/>
												</label>

												<label className='block'>
													<span
														className={labelClass}
													>
														{t('fields.email')}
													</span>
													<input
														required
														type='email'
														name='email'
														autoComplete='email'
														placeholder={t(
															'placeholders.email',
														)}
														className={fieldClass}
													/>
												</label>

												<label className='block'>
													<span
														className={labelClass}
													>
														{t(
															'fields.confirmEmail',
														)}
													</span>
													<input
														required
														type='email'
														name='confirmEmail'
														placeholder={t(
															'placeholders.confirmEmail',
														)}
														className={fieldClass}
													/>
												</label>
											</div>

											{error && (
												<p
													role='alert'
													className='text-xs leading-6 text-red-700'
												>
													{error}
												</p>
											)}

											<p className='max-w-md text-xs leading-6 text-primary/45'>
												{t('privacyNote')}
											</p>

											<button
												type='submit'
												disabled={isSubmitting}
												className='group inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-primary px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs'
											>
												<span>
													{isSubmitting
														? t('submitting')
														: t('submit')}
												</span>
												{!isSubmitting && (
													<span className='transition-transform duration-300 group-hover:translate-x-1'>
														→
													</span>
												)}
											</button>
										</form>
									</motion.div>
								)}

								{success && (
									<motion.div
										key='request-success'
										initial={
											shouldReduceMotion
												? false
												: { opacity: 0, y: 18 }
										}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.6, ease }}
										className='py-4'
									>
										<motion.div
											initial={
												shouldReduceMotion
													? false
													: { scale: 0.7, opacity: 0 }
											}
											animate={{ scale: 1, opacity: 1 }}
											transition={{
												duration: 0.5,
												delay: 0.1,
												ease,
											}}
											className='flex size-12 items-center justify-center border border-primary/25 text-primary'
										>
											<svg
												viewBox='0 0 24 24'
												fill='none'
												className='size-5'
												aria-hidden='true'
											>
												<path
													d='M5 12.5L10 17L19 7'
													stroke='currentColor'
													strokeWidth='1.5'
													strokeLinecap='square'
													strokeLinejoin='miter'
												/>
											</svg>
										</motion.div>

										<p className='mt-7 text-[10px] uppercase tracking-[0.18em] text-primary/50'>
											{t('successLabel')}
										</p>

										<h3 className='mt-3 font-display text-3xl text-primary sm:text-4xl'>
											{t('successTitle')}
										</h3>

										<p className='mt-4 max-w-md text-sm leading-7 text-primary/65'>
											{t('successDescription')}
										</p>

										<div className='mt-7 border-l border-primary/30 pl-4'>
											<p className='text-xs leading-6 text-primary/55'>
												{t('emailReminder')}
											</p>
										</div>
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

export default DownloadsApplicationChecklist;
