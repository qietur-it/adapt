'use client';

import { useState } from 'react';
import { inquiryTypes } from '@/lib/data';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

import Wrapper from '../Wrapper';

const initialForm = {
	name: '',
	email: '',
	phone: '',
	inquiry: '',
	message: '',
};

const ease = [0.22, 1, 0.36, 1] as const;

const ContactForm = () => {
	const t = useTranslations('Contact');
	const formT = useTranslations('Contact.form');
	const shouldReduceMotion = useReducedMotion() ?? false;

	const [status, setStatus] = useState<
		'idle' | 'loading' | 'success' | 'error'
	>('idle');

	const [form, setForm] = useState(initialForm);

	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
		>,
	) => {
		const { name, value } = e.target;

		setForm((prev) => ({
			...prev,
			[name]: value,
		}));

		if (status !== 'idle') setStatus('idle');
	};

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setStatus('loading');

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(form),
			});

			if (!response.ok) {
				throw new Error('Failed to send message');
			}

			setStatus('success');
			setForm(initialForm);
		} catch (error) {
			console.error('Contact form error:', error);
			setStatus('error');
		}
	};

	const inputClass =
		'mt-2 w-full border border-primary/15 bg-linen px-4 py-3.5 text-sm text-primary outline-none transition placeholder:text-primary/35 focus:border-primary/60 focus:ring-2 focus:ring-primary/10';

	const labelClass =
		'block text-[10px] uppercase tracking-[0.15em] text-primary/65';

	const reveal = shouldReduceMotion
		? {}
		: {
				initial: { opacity: 0, y: 25 },
				whileInView: { opacity: 1, y: 0 },
				viewport: { once: true, amount: 0.15 },
				transition: {
					duration: 0.8,
					ease,
				},
			};

	return (
		<section className='bg-linen py-20 md:py-28'>
			<Wrapper>
				<div className='grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24'>
					{/* Introduction */}
					<motion.div {...reveal} className='flex flex-col'>
						<span className='mb-8 block h-px w-10 bg-primary/50' />

						<h2 className='max-w-md font-display text-4xl leading-tight text-primary sm:text-5xl md:text-6xl'>
							{formT('title')}
						</h2>

						<p className='mt-7 max-w-sm text-sm leading-8 text-primary/65 md:text-base'>
							{formT('description')}
						</p>

						<div className='mt-12 border-t border-primary/20 pt-7'>
							<p className='text-[10px] uppercase tracking-[0.2em] text-primary/50'>
								{formT('direct-contact')}
							</p>

							<a
								href={`mailto:${t('mail')}`}
								className='mt-3 inline-block font-display text-xl text-primary transition-opacity hover:opacity-60'
							>
								{t('mail')}
							</a>
						</div>
					</motion.div>

					{/* Form panel */}
					<motion.div {...reveal}>
						<div className='bg-shell p-6 sm:p-9 lg:p-10'>
							<div className='mb-8 flex items-center justify-between border-b border-primary/15 pb-6'>
								<p className='text-[10px] uppercase tracking-[0.18em] text-primary/55'>
									{formT('eyebrow')}
								</p>

								<span className='h-px w-10 bg-primary/30' />
							</div>

							<form
								onSubmit={handleSubmit}
								className='flex flex-col gap-7'
							>
								{/* Name and email */}
								<div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
									<div>
										<label
											htmlFor='name'
											className={labelClass}
										>
											{formT('name')}
										</label>

										<input
											id='name'
											name='name'
											type='text'
											placeholder={formT(
												'name-placeholder',
											)}
											value={form.name}
											onChange={handleChange}
											className={inputClass}
											autoComplete='name'
											required
										/>
									</div>

									<div>
										<label
											htmlFor='email'
											className={labelClass}
										>
											{formT('email')}
										</label>

										<input
											id='email'
											name='email'
											type='email'
											placeholder={formT(
												'email-placeholder',
											)}
											value={form.email}
											onChange={handleChange}
											className={inputClass}
											autoComplete='email'
											required
										/>
									</div>
								</div>

								{/* Phone and inquiry */}
								<div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
									<div>
										<label
											htmlFor='phone'
											className={labelClass}
										>
											{formT('phone')}
										</label>

										<input
											id='phone'
											name='phone'
											type='tel'
											placeholder={formT(
												'phone-placeholder',
											)}
											value={form.phone}
											onChange={handleChange}
											className={inputClass}
											autoComplete='tel'
											required
										/>
									</div>

									<div>
										<label
											htmlFor='inquiry'
											className={labelClass}
										>
											{formT('inquiry')}
										</label>

										<div className='relative'>
											<select
												id='inquiry'
												name='inquiry'
												value={form.inquiry}
												onChange={handleChange}
												className={`${inputClass} appearance-none pr-10`}
												required
											>
												<option
													value=''
													disabled
													className='bg-linen'
												>
													{formT(
														'inquiry-placeholder',
													)}
												</option>

												{inquiryTypes.map((type) => (
													<option
														key={type}
														value={type}
														className='bg-linen'
													>
														{formT(
															`inquiry-types.${type}`,
														)}
													</option>
												))}
											</select>

											<span className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-primary/50'>
												↓
											</span>
										</div>
									</div>
								</div>

								{/* Message */}
								<div>
									<label
										htmlFor='message'
										className={labelClass}
									>
										{formT('message')}
									</label>

									<textarea
										id='message'
										name='message'
										rows={5}
										placeholder={formT(
											'message-placeholder',
										)}
										value={form.message}
										onChange={handleChange}
										className={`${inputClass} resize-none`}
										required
									/>
								</div>

								{/* Feedback */}
								{status === 'success' && (
									<motion.p
										initial={{ opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										role='status'
										className='border-l border-primary/40 py-2 pl-4 text-sm leading-6 text-primary'
									>
										{formT('success')}
									</motion.p>
								)}

								{status === 'error' && (
									<motion.p
										initial={{ opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										role='alert'
										className='border-l border-red-700/50 py-2 pl-4 text-sm leading-6 text-red-700'
									>
										{formT('error')}
									</motion.p>
								)}

								{/* Submit */}
								<div className='pt-2'>
									<motion.button
										type='submit'
										disabled={status === 'loading'}
										whileHover={
											shouldReduceMotion
												? undefined
												: { y: -2 }
										}
										whileTap={
											shouldReduceMotion
												? undefined
												: { scale: 0.98 }
										}
										className='group inline-flex min-h-12 items-center justify-center gap-4 border border-primary bg-primary px-6 py-3 text-center text-[10px] uppercase tracking-[0.15em] text-shell transition-all duration-500 hover:bg-transparent hover:text-primary disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs'
									>
										<span>
											{status === 'loading'
												? formT('sending')
												: formT('submit')}
										</span>

										{status !== 'loading' && (
											<span className='transition-transform duration-300 group-hover:translate-x-1'>
												→
											</span>
										)}
									</motion.button>
								</div>
							</form>
						</div>
					</motion.div>
				</div>
			</Wrapper>
		</section>
	);
};

export default ContactForm;
