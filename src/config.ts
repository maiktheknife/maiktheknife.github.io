export const SITE = {
	name: 'Max Menzel',
	role: 'Software & DevOps Engineer',
	url: 'https://maiktheknife.github.io',
	ogImage: '/images/profile-square.jpg',
	/** Contact address for the mailto link; the contact button is hidden while empty. */
	email: 'maiktheknife@gmail.com',
	/** Path to the public CV PDF; the CV button is hidden while empty. */
	cvUrl: '',
	/** Profile links; an empty string hides the link. */
	links: {
		github: 'https://github.com/maiktheknife',
		xing: 'https://www.xing.com/profile/Maximilian_Menzel4',
		credly: 'https://www.credly.com/users/maximilian-menzel.402dea59/badges/credly',
	} as Record<'github' | 'xing' | 'credly', string>,
} as const;
