/**
 * Edit this file to personalize the portfolio.
 * Avatar: public/images/portfolio-avatar.png
 * Videos: paste full YouTube watch/share URLs below.
 */
export const site = {
  name: 'Abu Sayaf',
  role: 'Senior Software Engineer & Architect',
  focus: 'Applied AI: LLM, RAG, Agents',
  experienceYears: '8+',
  location: 'Dhaka, Bangladesh',
  employer: { name: 'BajuTech', role: 'Founder & Software Architect', dates: 'Jul 2026 – Present' },
  education: {
    school: 'Bangladesh University of Business & Technology (BUBT)',
    degree: 'B.Sc. Computer Science',
    dates: 'Apr 2018 – Apr 2022',
    cgpa: '3.94/4.00',
  },
  phone: {
    label: '+880 1332 106696',
    href: 'tel:+8801332106696',
  },
  whatsapp: {
    number: '+8801643038855',
    display: '+880 1643 038855',
    label: 'Chat on WhatsApp',
    message: 'Hi Abu, I found your portfolio and would like to discuss a project.',
    href: 'https://wa.me/8801643038855?text=' + encodeURIComponent('Hi Abu, I found your portfolio and would like to discuss a project.'),
  },
  govtId: {
    image: '/images/govt-freelancer-id.webp',
    upworkImage: '/images/upwork-profile-card.webp',
    issuer: 'ICT Division, Government of Bangladesh',
    program: 'Digital Bangladesh · Freelancers Bangladesh',
    issueYear: 'May 2022',
    title: 'Full Stack Software Engineer',
  },
  avatar: {
    src: '/images/portfolio-avatar.png',
    alt: 'Portrait of Abu Sayaf',
  },
  headline: 'I design architecture that turns complexity into scalable, secure, reliable products.',
  intro: 'I build web and mobile products across public procurement, payments, commerce SaaS, and applied AI. At BajuTech, I lead architecture and development for multi-tenant commerce and AI-powered customer service.',
  experienceStatement: 'Designing resilient, efficient, AI-integrated systems built to scale, stay secure, and perform in production.',
  description: 'Abu Sayaf is a Senior Software Engineer & Architect focused on applied AI, working with TypeScript, React, Node.js, and Go. He founded BajuTech and leads engineering for its commerce and customer service platforms.',
  links: {
    email: 'abusayafcontact@gmail.com', // e.g. hello@your-domain.com
    github: 'https://github.com/sayafIsmael', // e.g. https://github.com/your-handle
    linkedin: 'https://www.linkedin.com/in/abu-sayaf-a92136174/', // e.g. https://www.linkedin.com/in/your-handle/
    upwork: 'https://www.upwork.com/freelancers/~016c0b856d16bae9fa', // paste your real Upwork profile URL
    youtube: 'https://www.youtube.com/@abusayafdev', // paste your real YouTube channel URL
    instagram: 'https://www.instagram.com/abusayafdev/',
    facebook: 'https://www.facebook.com/abusayaftech',
    x: 'https://x.com/abusayafdev',
    automation: 'https://inbox.bajutech.com/',
    ecommerce: 'https://commerce.bajutech.com/',
  },
  /** Google Analytics 4 web stream for www.abusayaf.online. */
  analytics: { gaMeasurementId: 'G-R9W6YCJKN7' },
  /** Hero promo video. Files live in public/assets/video. */
  promoVideo: {
    src: '/assets/video/abu-sayaf-intro.mp4',
    poster: '/assets/video/abu-sayaf-intro-poster.webp',
    title: 'Abu Sayaf — portfolio intro',
    duration: '0:39',
  },
  cv: { href: '/Abu_Sayaf_CV_2026.pdf', filename: 'Abu_Sayaf_CV_2026.pdf', label: 'Download CV' },
  upwork: {
    topRated: true,
    totalEarned: '$40K+',
    jobSuccess: 100,
    totalJobs: 22,
    totalHours: '2,394',
    hourlyRate: '$25–30',
    displayName: 'Abu S.',
    headline: 'Full-Stack Software Engineer | System Design | Cloud Architecture & Applied AI',
    title: 'Full-Stack Software Engineer (Top-Rated)',
    skillCertification: 'Software Engineering',
    rating: 5,
    blurb: 'I\u2019m a top rated and high earning Full Stack Software Engineer on Upwork with numerous 5-star reviews, including overly positive feedback.',
  },
  reviews: [
    { quote: 'Abu was a pleasure to work with and got the job done in a timely manner. Very much appreciated and wouldn\u2019t hesitate to hire him again for future projects.', name: 'Marlon Mckenzie', role: 'Project Manager', avatar: '/images/clients/marlon-mckenzie.webp' },
    { quote: 'Excellent Freelancer. Would hire again and again.', name: 'Kam Watson', role: 'CEO', avatar: '/images/clients/kam-watson-1.webp' },
    { quote: 'Sayaf is a highly skilled React/JavaScript developer. He was very accommodating to my development request. It was a pleasure working with him, and I highly recommend his services to others.', name: 'Kam Watson', role: 'CEO', avatar: '/images/clients/kam-watson-2.webp' },
    { quote: 'Extremely talented and research oriented. Abu helped proficiently with a lot of the technology queries and timely completion of deliverables. Plus, he\u2019s great to chat with!', name: 'Mofeez Khalid', role: 'Founder', avatar: '/images/clients/mofeez-khalid.webp' },
    { quote: 'Sayaf is an exceptionally skilled developer, delivering top-notch results with precision and efficiency \u2014 a true asset to any project.', name: 'Josh Eason', role: 'CTO', avatar: '/images/clients/josh-eason.webp' },
    { quote: 'Very good freelancer. I would recommend.', name: 'Garvan C Smyth', role: 'CEO', avatar: '/images/clients/garvan-smyth.webp' },
  ],
  showVideos: false, // Set to true whenever ready to show engineering videos section
  showNotes: false, // Set to true whenever ready to show engineering notes section
  videos: [
    { title: 'System design in practice', subject: 'Architecture · decision-making', url: '' },
    { title: 'Building reliable systems', subject: 'Engineering · operations', url: '' },
    { title: 'AI in real engineering workflows', subject: 'AI · verification · delivery', url: '' },
  ],
} as const;

export type SocialName = keyof typeof site.links;

/** Extract a YouTube video id from common URL formats. */
export function youtubeId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIndex = parts.findIndex((part) => part === 'embed' || part === 'shorts' || part === 'live');
      if (embedIndex >= 0 && parts[embedIndex + 1]) return parts[embedIndex + 1];
    }
  } catch {
    return null;
  }
  return null;
}
