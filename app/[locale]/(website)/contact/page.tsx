import GoogleMap from '@/components/website/GoogleMap';
import ContactForm from '@/components/website/contact/ContactForm';
import ContactHero from '@/components/website/contact/ContactHero';
import ContactProcess from '@/components/website/contact/ContactProcess';

const Contact = () => {
	return (
		<main className='overflow-hidden'>
			{/* Contact Hero */}
			<ContactHero />

			{/* Contact Form */}
			<ContactForm />

			{/* Contact Process */}
			<ContactProcess />

			{/* Google Map */}
			<GoogleMap />
		</main>
	);
};

export default Contact;
