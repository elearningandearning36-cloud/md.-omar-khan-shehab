export type SkillCategory = 'All' | 'Design & Media' | 'Web & Digital' | 'Office & Data';

export type InquiryTopic =
  | 'Entry-Level Job Opportunity'
  | 'Graphic Design Project'
  | 'Web Development & SEO'
  | 'Data Entry & Office Support';

export interface SkillGroup {
  id: string;
  index: string;
  category: Exclude<SkillCategory, 'All'>;
  span: 'wide' | 'standard';
  headline: string;
  summary: string;
  inquiryTopic: InquiryTopic;
  deliverables: string[];
  skills: {
    name: string;
    detail: string;
  }[];
}

export interface EducationItem {
  degree: string;
  stream: string;
  institution: string;
  location: string;
  year: string;
  gpa: string;
  scale: string;
}

export interface StrengthItem {
  index: string;
  title: string;
  description: string;
}

export interface HighlightStat {
  value: string;
  label: string;
  context: string;
}

export const CV_IMAGE_PATH = '/assets/aistudio/Code_Generated_Image_0a4b340c.png';
export const PORTRAIT_IMAGE_PATH = '/assets/aistudio/omar_portrait.png';

export const CANDIDATE = {
  fullName: 'Md. Omar Khan Shehab',
  titleLine: 'Graphic Design · Web Development · Data Entry',
  availability: 'Dhaka, Bangladesh · Available for Entry-Level & Freelance Roles',
  objective:
    'Motivated and dedicated science graduate seeking an entry-level position with a reputable organization. Eager to apply my skills in graphic design, web development and data entry, and to contribute to organizational growth while continuing to learn through practical experience. Hardworking and honest, with a strong willingness to take on new challenges and achieve professional excellence.',
  contact: {
    email: 'mdshehabomar@gmail.com',
    phone: '+88 01622 038676',
    phoneHref: 'tel:+8801622038676',
    address: 'Dhaka, Bangladesh',
  },
  personalDetails: [
    { label: 'Full Name', value: 'Md. Omar Khan Shehab' },
    { label: 'Date of Birth', value: '05 May 2007' },
    { label: 'Nationality', value: 'Bangladeshi' },
    { label: 'Residency / Visa Status', value: 'Residency' },
    { label: 'Gender', value: 'Male' },
    { label: 'Marital Status', value: 'Unmarried' },
  ],
  languages: [
    { name: 'Bengali', note: 'Native / Primary' },
    { name: 'English', note: 'Professional & Academic' },
    { name: 'Hindi', note: 'Conversational' },
  ],
  hobbies: ['Cricket', 'Cooking', 'Travelling', 'Typing'],
  experienceStatus: {
    status: 'Fresher — Entry-Level Candidate',
    summary:
      'Currently seeking an opportunity to begin my professional career, apply my academic knowledge, develop practical skills and contribute to the growth of a reputable organization.',
  },
};

export const HERO_HIGHLIGHTS: HighlightStat[] = [
  {
    value: '4.00 / 5.00',
    label: 'HSC Science GPA',
    context: 'Lakshmipur Govt College · 2025',
  },
  {
    value: '5.00 / 5.00',
    label: 'SSC Science GPA',
    context: 'Lakshmipur Adarsha Samad Govt High School · 2023',
  },
  {
    value: '11 Tools',
    label: 'Core Technical Stack',
    context: 'Photoshop, CapCut, Web Dev, SEO & MS Office',
  },
  {
    value: '3 Languages',
    label: 'Multilingual Fluency',
    context: 'Bengali, English & Hindi',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'design-media',
    index: '01.',
    category: 'Design & Media',
    span: 'wide',
    headline: 'Visual Branding & Short-Form Video Production',
    summary:
      'Creating clean marketing graphics, retouched imagery, and structured video edits tailored for digital campaigns and social channels.',
    inquiryTopic: 'Graphic Design Project',
    deliverables: [
      'Social media graphics, banners, and promotional layouts',
      'Image retouching, background removal, and color balancing',
      'Paced video cuts, subtitles, and audio sync in CapCut',
    ],
    skills: [
      {
        name: 'Graphic Design',
        detail: 'Clean typography, visual hierarchy, and brand-consistent layouts.',
      },
      {
        name: 'Adobe Photoshop',
        detail: 'Photo manipulation, retouching, compositing, and web-ready exports.',
      },
      {
        name: 'Video Editing (CapCut)',
        detail: 'Short-form edits, motion transitions, captions, and sound alignment.',
      },
    ],
  },
  {
    id: 'web-digital',
    index: '02.',
    category: 'Web & Digital',
    span: 'standard',
    headline: 'Front-End Structure & Search Visibility',
    summary:
      'Building structured web pages supported by search optimization hygiene and thorough online research.',
    inquiryTopic: 'Web Development & SEO',
    deliverables: [
      'Responsive page layouts and clean front-end formatting',
      'On-page SEO metadata, headings, and keyword placement',
      'Verified internet research and competitor data gathering',
    ],
    skills: [
      {
        name: 'Web Development',
        detail: 'Structured layouts, clean markup, and responsive presentation.',
      },
      {
        name: 'SEO',
        detail: 'Search-friendly page structure, meta tags, and content indexing.',
      },
      {
        name: 'Internet Research',
        detail: 'Accurate source verification, lead discovery, and market briefs.',
      },
    ],
  },
  {
    id: 'office-data',
    index: '03.',
    category: 'Office & Data',
    span: 'wide',
    headline: 'Accurate Data Operations & Business Documentation',
    summary:
      'High-accuracy typing, structured spreadsheet management, and polished documentation across the Microsoft Office suite.',
    inquiryTopic: 'Data Entry & Office Support',
    deliverables: [
      'Error-checked spreadsheet entry, formatting, and cleanup',
      'Executive reports and formal correspondence in MS Word',
      'Clear, structured slide presentations in MS PowerPoint',
    ],
    skills: [
      {
        name: 'Data Entry',
        detail: 'Accurate record digitization, database updates, and verification.',
      },
      {
        name: 'Typing',
        detail: 'Fast, reliable document transcription and daily keyboard efficiency.',
      },
      {
        name: 'MS Word',
        detail: 'Structured formatting, formal letters, and clean reports.',
      },
      {
        name: 'MS Excel',
        detail: 'Organized tables, tracking sheets, and structured data cleanup.',
      },
      {
        name: 'MS PowerPoint',
        detail: 'Clear slide decks for meetings and project briefings.',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Higher Secondary Certificate (HSC)',
    stream: 'Science',
    institution: 'Lakshmipur Govt College',
    location: 'Lakshmipur, Bangladesh',
    year: '2025',
    gpa: '4.00',
    scale: '5.00',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    stream: 'Science',
    institution: 'Lakshmipur Adarsha Samad Govt High School',
    location: 'Lakshmipur, Bangladesh',
    year: '2023',
    gpa: '5.00',
    scale: '5.00',
  },
];

export const KEY_STRENGTHS: StrengthItem[] = [
  {
    index: '01.',
    title: 'Timely & Efficient Delivery',
    description: 'Completing tasks efficiently and on time with consistent attention to detail.',
  },
  {
    index: '02.',
    title: 'Discipline & Professionalism',
    description: 'Maintaining strong workplace discipline, integrity, and dependable conduct.',
  },
  {
    index: '03.',
    title: 'Collaborative Teamwork',
    description: 'Working effectively across teams and communicating clearly with colleagues.',
  },
  {
    index: '04.',
    title: 'Continuous Improvement',
    description: 'Eager to learn new tools, adapt to feedback, and steadily raise output quality.',
  },
];
