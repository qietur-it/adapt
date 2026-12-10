export const rooms = [
	{
		id: 'premium-deluxe',
		image: '/images/rooms/premium-deluxe.webp',
		title: 'premium-deluxe',
		description: 'premium-deluxe-description',
		price: 'premium-deluxe-price',
		guests: 4,
		beds: 3,
		bathrooms: 2,
		breakfast: 'not-included',
		services: [
			'wifi',
			'heathen',
			'coffee',
			'tv',
			'laundry-service',
			'mini-bar',
			'spa',
			'business-center',
			'gym',
		],
		images: ['/images/rooms/premium-deluxe.webp', '/images/rooms/gallery-bath.webp', '/images/rooms/gallery-lounge.webp'],
	},
	{
		id: 'executive-suite',
		image: '/images/rooms/executive-suite.webp',
		title: 'executive-suite',
		description: 'executive-suite-description',
		price: 'executive-suite-price',
		guests: 2,
		beds: 1,
		bathrooms: 2,
		breakfast: 'included',
		services: [
			'wifi',
			'heathen',
			'coffee',
			'tv',
			'laundry-service',
			'mini-bar',
			'spa',
			'business-center',
			'gym',
		],
		images: ['/images/rooms/executive-suite.webp', '/images/rooms/gallery-bath.webp', '/images/rooms/gallery-lounge.webp'],
	},
	{
		id: 'presidential-villa',
		image: '/images/rooms/presidential-villa.webp',
		title: 'presidential-villa',
		description: 'presidential-villa-description',
		price: 'presidential-villa-price',
		guests: 6,
		beds: 4,
		bathrooms: 2,
		breakfast: 'included',
		services: [
			'wifi',
			'heathen',
			'coffee',
			'tv',
			'laundry-service',
			'mini-bar',
			'spa',
			'business-center',
			'gym',
		],
		images: ['/images/rooms/presidential-villa.webp', '/images/rooms/gallery-bath.webp', '/images/rooms/gallery-lounge.webp'],
	},
	{
		id: 'celebrity-suit',
		image: '/images/rooms/celebrity-suite.webp',
		title: 'celebrity-suit',
		description: 'celebrity-suit-description',
		price: 'celebrity-suit-price',
		guests: 6,
		beds: 4,
		bathrooms: 2,
		breakfast: 'included',
		services: [
			'wifi',
			'heathen',
			'coffee',
			'tv',
			'laundry-service',
			'mini-bar',
			'spa',
			'business-center',
			'gym',
		],
		images: ['/images/rooms/celebrity-suite.webp', '/images/rooms/gallery-bath.webp', '/images/rooms/gallery-lounge.webp'],
	},
] as const;

export type RoomType = (typeof rooms)[number];

export const navigation = [
	// { href: '/', key: 'home' },
	{ href: '/about', key: 'about' },
	{ href: '/adapt-franchise', key: 'adapt-franchise' },
	{ href: '/for-governments', key: 'for-governments' },
	{ href: '/for-facility-owners', key: 'for-facility-owners' },
	{ href: '/our-resorts', key: 'our-resorts' },
	// { href: '/experience', key: 'experience' },
	// { href: "/gallery", key: "gallery" },
	{ href: '/contact', key: 'contact' },
	// { href: "/faqs", key: "faqs" },
] as const;

export type NavigationType = (typeof navigation)[number];

// Grouped list: used by the header
export const headerNavigation = [
	{ type: 'link', href: '/', key: 'home' },
	{ type: 'link', href: '/about', key: 'about' },
	{ type: 'link', href: '/adapt-franchise', key: 'adapt-franchise' },
	{
		type: 'group',
		key: 'partners',
		children: [
			{ href: '/for-governments', key: 'for-governments' },
			{ href: '/for-facility-owners', key: 'for-facility-owners' },
		],
	},
	{ type: 'link', href: '/our-resorts', key: 'our-resorts' },
	{ type: 'link', href: '/contact', key: 'contact' },
] as const;

export type HeaderNavigationType = (typeof headerNavigation)[number];

export const socialLinks = [
	{
		name: 'Facebook',
		icon: 'basil:facebook-solid',
		href: 'https://www.facebook.com',
	},
	{
		name: 'Instagram',
		icon: 'basil:instagram-solid',
		href: 'https://www.instagram.com',
	},
	{
		name: 'X',
		icon: 'basil:twitter-solid',
		href: 'https://www.x.com',
	},
] as const;

export type SocialLinkType = (typeof socialLinks)[number];

export const secondaryLinks = [
	{ href: '/franchise-support', key: 'franchise-support' },
	{ href: '/join-franchise', key: 'join-franchise' },
	{ href: '/impact', key: 'impact' },
	{ href: '/leadership-team', key: 'leadership-team' },
	{ href: '/downloads', key: 'downloads' },
	{ href: '/faqs', key: 'faqs' },
] as const;

export type SecondaryLinkType = (typeof secondaryLinks)[number];

export const legalLinks = [
	{ href: '/franchise-disclaimer', key: 'franchise-disclaimer' },
	{ href: '/privacy-policy', key: 'privacy-policy' },
	{ href: '/terms-of-use', key: 'terms-of-use' },
	{ href: '/cookie-policy', key: 'cookie-policy' },
] as const;

export type LegalLinkType = (typeof legalLinks)[number];

export const inquiryTypes = [
	'government',
	'private',
	'investor',
	'other',
] as const;

export type InquiryType = (typeof inquiryTypes)[number];
