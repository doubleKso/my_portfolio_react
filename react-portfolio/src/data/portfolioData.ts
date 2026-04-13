export type NavItem = {
  id: string;
  label: string;
};

export type SocialLink = {
  label: string;
  url: string;
};

export type Service = {
  icon: 'devices' | 'performance' | 'cloud' | 'design' | 'security' | 'testing';
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  text: string;
};

export type Experience = {
  title: string;
  company: string;
  dates: string;
  isHighlighted?: boolean;
};

export type Project = {
  title: string;
  description: string;
  isHighlighted?: boolean;
};

export type Tech = {
  name: string;
  assetPath: string;
};

export const profile = {
  shortName: 'DK',
  fullNameSingleLine: 'KAUNG KHANT SHEIN OO',
  fullNameTop: 'KAUNG KHANT',
  fullNameBottom: 'SHEIN OO',
  about:
    'I am a passionate and hardworking mobile application developer with a strong focus on building high-quality, scalable apps. I am a fast learner who quickly adapts to new technologies and enjoys solving complex problems. Currently working at the Linux Lab Myanmar Company Limited as a Mobile Application Developer, I am committed to continuous improvement and delivering impactful mobile solutions through clean architecture and modern development practices.',
  profileImagePath: '/assets/images/kkso.jpg',
  cvUrl:
    'https://docs.google.com/document/d/10a-B2dg-d_A-g2f5s-I4x_G-J-F-Z_A/edit?usp=sharing&ouid=114389944627440027154&rtpof=true&sd=true',
};

export const navItems: NavItem[] = [
  { id: 'about', label: 'About Me' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kaung-khant-shein-oo-747874212/',
  },
  { label: 'GitHub', url: 'https://github.com/doubleKso' },
  {
    label: 'Facebook',
    url: 'https://www.facebook.com/kaung.khant.shein.oo.2025/',
  },
  { label: 'Instagram', url: 'https://www.instagram.com/doublekso/' },
];

export const technologies: Tech[] = [
  { name: 'Flutter', assetPath: '/assets/images/flutter.png' },
  { name: 'Dart', assetPath: '/assets/images/dart.png' },
  { name: 'Java', assetPath: '/assets/images/java.png' },
  { name: 'HTML', assetPath: '/assets/images/html.png' },
  { name: 'CSS', assetPath: '/assets/images/css.png' },
  { name: 'Node.js', assetPath: '/assets/images/nodejs.png' },
  { name: 'Firebase', assetPath: '/assets/images/firebase.png' },
  { name: 'MySQL', assetPath: '/assets/images/mysql.png' },
  { name: 'MongoDB', assetPath: '/assets/images/mongodb.png' },
  { name: 'GitHub', assetPath: '/assets/images/github.png' },
  { name: 'AWS', assetPath: '/assets/images/aws.png' },
  { name: 'VS Code', assetPath: '/assets/images/vscode.png' },
];

export const services: Service[] = [
  {
    icon: 'devices',
    title: 'FLUTTER & DESKTOP DEVELOPMENT',
    description:
      'Build high-performance apps for iOS, Android, and Windows desktop from a single Flutter codebase.',
  },
  {
    icon: 'performance',
    title: 'STATE MANAGEMENT & PERFORMANCE',
    description:
      'Design scalable Flutter architectures using Bloc, Riverpod, GetX, and Provider with optimized performance.',
  },
  {
    icon: 'cloud',
    title: 'API & FIREBASE INTEGRATION',
    description:
      'Integrate REST APIs and Firebase services for secure authentication, real-time data, and cloud features.',
  },
  {
    icon: 'design',
    title: 'CUSTOM UI & RESPONSIVE DESIGN',
    description:
      'Create clean, responsive Flutter UIs with reusable components and smooth animations.',
  },
  {
    icon: 'security',
    title: 'AUTHENTICATION & SECURITY',
    description:
      'Implement secure login flows using Firebase Auth, OAuth, and best security practices.',
  },
  {
    icon: 'testing',
    title: 'TESTING & CI/CD',
    description:
      'Ensure reliability with automated testing and CI/CD pipelines for multi-platform deployment.',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Chit Myat Noe Wai',
    role: 'Senior Team Lead',
    text:
      'I confidently recommend Kaung Khant Shien Oo as a junior developer. He is hardworking, reliable, and has demonstrated both technical ability and strong potential for growth. Any development team would benefit from having him.',
  },
  {
    name: 'May Khine Thin Han',
    role: 'Manager',
    text:
      'Kaung Khant Shein Oo is a very talented developer. He is a great team player and always delivers high-quality work. I would be happy to work with him again.',
  },
];

export const experiences: Experience[] = [
  {
    title: 'MOBILE APPLICATION DEVELOPER',
    company: 'LINUX LAB MYNAMAR COMPANY LIMITED',
    dates: 'February 2026 - Present',
    isHighlighted: true,
  },
  {
    title: 'JUNIOR MOBILE APPLICATION DEVELOPER',
    company: 'MYANMAR INFORMATION TECHNOLOGY COMPANY LIMITED',
    dates: 'April 2024 - January 2026',
  },
  {
    title: 'INTERNSHIP',
    company: 'TECH PLUS SOLUTION COMPANY LIMITED',
    dates: 'August 2023 - February 2024',
  },
  {
    title: 'REGIONAL TEAM LEADER',
    company: 'RENT 2 OWN MYANMAR COMPANY LIMITED',
    dates: 'July 2021 - May 2023',
  },
];

export const projects: Project[] = [
  {
    title: 'AsiaRoyal Hospital Booking App',
    description:
      'AsiaRoyal Hospital Booking App is a patient-focused mobile solution designed to simplify healthcare access. Users can easily book doctor appointments, manage schedules, view hospital services, and receive timely notifications. The app enhances patient experience by reducing wait times and providing a seamless, efficient booking process.',
  },
  {
    title: 'GrandHantha Hospital Booking App',
    description:
      'GrandHantha Hospital Booking App offers a modern and convenient way for patients to connect with healthcare providers. The app enables appointment scheduling, doctor availability tracking, and service information access, ensuring a smooth and reliable hospital visit experience through a user-friendly interface.',
  },
  {
    title: 'YKKOPOS',
    description:
      'YKKOPOS is a point-of-sale system developed exclusively for Food & Beverage operations. The application focuses on efficient order management, menu and modifier handling, kitchen workflow integration, and real-time sales processing. It is designed for online-first environments, enabling instant data synchronization and centralized control for F&B businesses.',
  },
  {
    title: 'EzPOS',
    description:
      'EzPOS is a cross-platform point-of-sale solution built with Flutter for both retail and Food & Beverage businesses, including full support for Windows desktop applications. The system features adaptive layouts for large screens, fast billing, inventory and menu management, and multi-payment processing. EzPOS implements offline transaction processing with local data persistence and background synchronization, ensuring uninterrupted operations across mobile and desktop platforms.',
  },
];

export const contact = {
  email: 'kaungkhantsheinoo98.ucsm@gmail.com',
  phone: '+959796400195',
};
