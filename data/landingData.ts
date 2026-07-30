import {
  NavItem,
  StatItem,
  PartnerLogo,
  DomainItem,
  CourseSegment,
  SkillCategory,
  DeliveryFeature,
  FaqItem,
  TestimonialItem,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Stats", href: "#track-record" },
  { label: "Clients", href: "#partnerships" },
  { label: "Accredian Edge", href: "#accredian-edge" },
  { label: "CAT", href: "#cat-framework" },
  { label: "How It Works", href: "#deliver-results" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];



export const TRACK_RECORD_DATA: StatItem[] = [
  {
    id: "1",
    value: "10K+",
    label: "Professionals Trained For Exceptional Career Success",
    badgeText: "10K+",
  },
  {
    id: "2",
    value: "200+",
    label: "Sessions Delivered With Unmatched Learning Excellence",
    badgeText: "200+",
  },
  {
    id: "3",
    value: "5K+",
    label: "Active Learners Engaged In Dynamic Courses",
    badgeText: "5K+",
  },
];

export const PARTNERS_DATA: PartnerLogo[] = [
  {
    name: "Reliance Industries Limited",
    logoUrl:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
    className: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
  },
  {
    name: "HCL",
    logoUrl:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png",
    className: "object-contain w-16 h-16 sm:w-24 sm:h-24 md:w-40 md:h-40",
  },
  {
    name: "IBM",
    logoUrl:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png",
    className: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
  },
  {
    name: "CRIF",
    logoUrl:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png",
    className: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
  },
  {
    name: "ADP",
    logoUrl:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
    className: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
  },
  {
    name: "Bayer",
    logoUrl:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
    className: "object-contain w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24",
  },
];



export const DOMAIN_EXPERTISE_DATA: DomainItem[] = [
  { id: "1", title: "Product Management", iconName: "Sparkles" },
  { id: "2", title: "Data & Analytics", iconName: "BarChart3" },
  { id: "3", title: "Leadership & Strategy", iconName: "Users" },
  { id: "4", title: "Tailored Curriculum", iconName: "BookOpen" },
  { id: "5", title: "Continuous Certification", iconName: "ShieldCheck" },
  { id: "6", title: "Global Execution", iconName: "Globe" },
  { id: "7", title: "Financial Management", iconName: "CreditCard" },
];

export const COURSE_SEGMENTATION_DATA: CourseSegment[] = [
  {
    id: "1",
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    imageSrc: "/images/course-segmentation1.webp",
  },
  {
    id: "2",
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    imageSrc: "/images/course-segmentation2.webp",
  },
  {
    id: "3",
    title: "Team Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    imageSrc: "/images/course-segmentation3.webp",
  },
  {
    id: "4",
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    imageSrc: "/images/course-segmentation4.webp",
  },
];

export const STRATEGIC_SKILL_DATA: SkillCategory[] = [
  {
    id: "1",
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
    iconName: "MonitorCheck",
  },
  {
    id: "2",
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
    iconName: "MonitorX",
  },
  {
    id: "3",
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
    iconName: "GraduationCap",
  },
  {
    id: "4",
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
    iconName: "Briefcase",
  },
];



export const DELIVER_RESULTS_DATA: (DeliveryFeature & { stepNumber: number })[] = [
  {
    id: "1",
    stepNumber: 1,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    iconName: "BarChart3",
  },
  {
    id: "2",
    stepNumber: 2,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    iconName: "Presentation",
  },
  {
    id: "3",
    stepNumber: 3,
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
    iconName: "Tv2",
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "1",
    category: "About the Course",
    question: "What types of corporate training programs does Accredian offer?",
    answer:
      "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
  },
  {
    id: "2",
    category: "About the Course",
    question: "What domain specializations are available?",
    answer:
      "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
  },
  {
    id: "3",
    category: "About the Delivery",
    question: "What mode of delivery is used for enterprise training?",
    answer:
      "We support live interactive online workshops, hybrid bootcamps, self-paced learning pathways, and on-site executive masterclasses based on your team's preference.",
  },
  {
    id: "4",
    category: "About the Delivery",
    question: "Who are the instructors and mentors?",
    answer:
      "Our instructors are senior industry veterans, principal engineers, and product leaders from premier global tech companies and research institutions.",
  },
  {
    id: "5",
    category: "Miscellaneous",
    question: "How do you measure the ROI and impact of the training?",
    answer:
      "We provide pre- and post-assessment analytics, real-world project evaluations, team productivity metrics, and post-program feedback reports to track clear business ROI.",
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "1",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
    authorName: "",
    authorTitle: "",
    companyName: "ADP",
    companyLogo:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
  },
  {
    id: "2",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
    authorName: "",
    authorTitle: "",
    companyName: "Bayer",
    companyLogo:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
  },
  {
    id: "3",
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
    authorName: "",
    authorTitle: "",
    companyName: "Reliance",
    companyLogo:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
  },
  {
    id: "4",
    quote:
      "Accredian's enterprise upskilling modules helped our engineering teams seamlessly transition to advanced cloud and AI practices with zero downtime.",
    authorName: "",
    authorTitle: "",
    companyName: "IBM",
    companyLogo:
      "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png",
  },
];
