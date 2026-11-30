'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

type ApplyProjectFormProps = {
	onSubmit: (data: FormData) => void | Promise<void>;
};

const ease = [0.22, 1, 0.36, 1] as const;

const fieldClass =
	'mt-2 w-full border border-primary/15 bg-shell/60 px-4 py-3.5 text-sm text-primary outline-none transition placeholder:text-primary/35 focus:border-primary/60 focus:ring-2 focus:ring-primary/10';

const labelClass = 'block text-sm font-medium text-primary';

const ApplyProjectForm = ({ onSubmit }: ApplyProjectFormProps) => {
	const t = useTranslations('Apply.form');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const [submitting, setSubmitting] = useState(false);
	const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if (submitting) return;

		setSubmitting(true);
		setStatus('idle');

		const formData = new FormData(event.currentTarget);

		try {
			await onSubmit(formData);
			setStatus('success');
			event.currentTarget.reset();
		} catch {
			setStatus('error');
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<section className='relative overflow-hidden bg-linen py-24 sm:py-28 lg:py-36'>
			<Wrapper>
				<div className='grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20'>
					{/* Introduction */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 24 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.8, ease }}
						className='lg:sticky lg:top-32 lg:self-start'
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
								Adapt
							</span>
							<p className='mt-3 max-w-xs font-display text-2xl leading-snug text-primary/80'>
								{t('sideNote')}
							</p>
						</div>
					</motion.div>

					{/* Application form */}
					<motion.div
						initial={
							shouldReduceMotion ? false : { opacity: 0, y: 32 }
						}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.9, ease }}
						className='border border-primary/10 bg-shell p-5 shadow-[0_20px_70px_rgba(35,45,35,0.06)] sm:p-8 lg:p-10'
					>
						<form onSubmit={handleSubmit} className='space-y-10'>
							{/* Applicant details */}
							<div>
								<div className='mb-7 flex items-center justify-between gap-4 border-b border-primary/15 pb-4'>
									<h3 className='font-display text-2xl text-primary sm:text-3xl'>
										{t('applicantHeading')}
									</h3>
									<span className='text-xs text-primary/40'>
										{t('requiredNote')}
									</span>
								</div>

								<div className='grid gap-5 sm:grid-cols-2'>
									<div>
										<label
											className={labelClass}
											htmlFor='applicantName'
										>
											{t('fields.applicantName')}
										</label>
										<input
											className={fieldClass}
											id='applicantName'
											name='applicantName'
											type='text'
											autoComplete='name'
											placeholder={t(
												'placeholders.applicantName',
											)}
											required
										/>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='email'
										>
											{t('fields.email')}
										</label>
										<input
											className={fieldClass}
											id='email'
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
											htmlFor='phone'
										>
											{t('fields.phone')}
										</label>
										<input
											className={fieldClass}
											id='phone'
											name='phone'
											type='tel'
											autoComplete='tel'
											placeholder={t(
												'placeholders.phone',
											)}
											required
										/>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='organisation'
										>
											{t('fields.organisation')}
										</label>
										<input
											className={fieldClass}
											id='organisation'
											name='organisation'
											type='text'
											autoComplete='organization'
											placeholder={t(
												'placeholders.organisation',
											)}
										/>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='organisationType'
										>
											{t('fields.organisationType')}
										</label>
										<select
											className={fieldClass}
											id='organisationType'
											name='organisationType'
											defaultValue=''
											required
										>
											<option value='' disabled>
												{t('placeholders.select')}
											</option>
											<option value='individual'>
												{t('options.individual')}
											</option>
											<option value='company'>
												{t('options.company')}
											</option>
											<option value='partnership'>
												{t('options.partnership')}
											</option>
											<option value='government'>
												{t('options.government')}
											</option>
											<option value='other'>
												{t('options.other')}
											</option>
										</select>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='country'
										>
											{t('fields.country')}
										</label>
										<input
											className={fieldClass}
											id='country'
											name='country'
											type='text'
											autoComplete='country-name'
											placeholder={t(
												'placeholders.country',
											)}
											required
										/>
									</div>

									<div className='sm:col-span-2'>
										<label
											className={labelClass}
											htmlFor='location'
										>
											{t('fields.location')}
										</label>
										<input
											className={fieldClass}
											id='location'
											name='location'
											type='text'
											placeholder={t(
												'placeholders.location',
											)}
											required
										/>
									</div>
								</div>
							</div>

							{/* Project details */}
							<div>
								<div className='mb-7 border-b border-primary/15 pb-4'>
									<h3 className='font-display text-2xl text-primary sm:text-3xl'>
										{t('projectHeading')}
									</h3>
								</div>

								<div className='space-y-5'>
									<div>
										<label
											className={labelClass}
											htmlFor='projectType'
										>
											{t('fields.projectType')}
										</label>
										<select
											className={fieldClass}
											id='projectType'
											name='projectType'
											defaultValue=''
											required
										>
											<option value='' disabled>
												{t('placeholders.select')}
											</option>
											<option value='existing'>
												{t('options.existing')}
											</option>
											<option value='new'>
												{t('options.new')}
											</option>
											<option value='undecided'>
												{t('options.undecided')}
											</option>
										</select>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='propertyDescription'
										>
											{t('fields.propertyDescription')}
										</label>
										<textarea
											className={`${fieldClass} min-h-32 resize-y`}
											id='propertyDescription'
											name='propertyDescription'
											placeholder={t(
												'placeholders.propertyDescription',
											)}
											required
										/>
									</div>

									<div className='grid gap-5 sm:grid-cols-2'>
										<div>
											<label
												className={labelClass}
												htmlFor='roomCount'
											>
												{t('fields.roomCount')}
											</label>
											<input
												className={fieldClass}
												id='roomCount'
												name='roomCount'
												type='number'
												min='1'
												placeholder={t(
													'placeholders.roomCount',
												)}
											/>
										</div>

										<div>
											<label
												className={labelClass}
												htmlFor='openingDate'
											>
												{t('fields.openingDate')}
											</label>
											<input
												className={fieldClass}
												id='openingDate'
												name='openingDate'
												type='date'
											/>
										</div>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='fundingApproach'
										>
											{t('fields.fundingApproach')}
										</label>
										<select
											className={fieldClass}
											id='fundingApproach'
											name='fundingApproach'
											defaultValue=''
											required
										>
											<option value='' disabled>
												{t('placeholders.select')}
											</option>
											<option value='self-funded'>
												{t('options.selfFunded')}
											</option>
											<option value='investors'>
												{t('options.investors')}
											</option>
											<option value='financing'>
												{t('options.financing')}
											</option>
											<option value='combination'>
												{t('options.combination')}
											</option>
											<option value='other'>
												{t('options.other')}
											</option>
										</select>
									</div>

									<div>
										<label
											className={labelClass}
											htmlFor='referralSource'
										>
											{t('fields.referralSource')}
										</label>
										<select
											className={fieldClass}
											id='referralSource'
											name='referralSource'
											defaultValue=''
										>
											<option value='' disabled>
												{t('placeholders.select')}
											</option>
											<option value='website'>
												{t('options.website')}
											</option>
											<option value='social'>
												{t('options.social')}
											</option>
											<option value='referral'>
												{t('options.referral')}
											</option>
											<option value='event'>
												{t('options.event')}
											</option>
											<option value='other'>
												{t('options.other')}
											</option>
										</select>
									</div>
								</div>
							</div>

							{/* Submission */}
							<div className='border-t border-primary/15 pt-7'>
								{status === 'success' && (
									<p
										role='status'
										className='mb-5 border border-green-800/20 bg-green-800/5 px-4 py-3 text-sm text-green-900'
									>
										{t('success')}
									</p>
								)}

								{status === 'error' && (
									<p
										role='alert'
										className='mb-5 border border-red-800/20 bg-red-800/5 px-4 py-3 text-sm text-red-900'
									>
										{t('error')}
									</p>
								)}

								<div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
									<p className='max-w-xs text-xs leading-6 text-primary/50'>
										{t('privacyNote')}
									</p>

									<button
										type='submit'
										disabled={submitting}
										className='inline-flex min-h-14 items-center justify-center gap-4 bg-primary px-8 py-4 text-sm font-medium text-shell transition duration-300 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60'
									>
										{submitting
											? t('submitting')
											: t('submit')}
										{!submitting && (
											<svg
												viewBox='0 0 24 24'
												fill='none'
												className='h-4 w-4'
												aria-hidden='true'
											>
												<path
													d='M5 12H19M12 5L19 12L12 19'
													stroke='currentColor'
													strokeWidth='1.6'
													strokeLinecap='round'
													strokeLinejoin='round'
												/>
											</svg>
										)}
									</button>
								</div>
							</div>
						</form>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default ApplyProjectForm;
