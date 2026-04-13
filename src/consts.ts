// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Bipin Paul Bedi';
export const SITE_DESCRIPTION = 'scribbling notions.';

export const CV_URL = 'https://bipinpaulbedi.com/resume.pdf';

export const CONTACT = {
  organization: 'ThinkCore Pty Ltd',
  addressLines: [
    'aspiring philanthropists, curious entrepreneur, struggling artist, persistent hustler, novice philosopher.',
  ],
  emails: [
    'bipinpaulbedi@gmail.com',
  ],
};

export type SocialIcon = 'website' | 'scholar' | 'email' | 'github' | 'linkedin' | 'twitter';

export const SOCIAL_LINKS: ReadonlyArray<{
  label: string;
  href: string;
  icon: SocialIcon;
}> = [
  {
    label: 'GitHub',
    href: 'https://github.com/bipinpaulbedi/',
    icon: 'github',
  },
  {
    label: 'Email',
    href: 'mailto:bipinpaulbedi@gmail.com',
    icon: 'email',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/bipinpaulbedi/',
    icon: 'linkedin',
  },
  {
    label: 'X',
    href: 'https://x.com/BipinPaulBedi',
    icon: 'twitter',
  },
];

export const FOOTER_CREDIT = {
  designerName: '',
  designerUrl: '',
  sourceLabel: '',
  sourceUrl: '',
};
