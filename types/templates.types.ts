export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  siteName: string;
}

export interface SeoData {
  title: string;
  description: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

export interface HeadingData {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
}

export interface IconCardItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface OptionItem {
  id: string;
  label: string;
}

export interface FactItem {
  id: string;
  icon: string;
  label: string;
  value: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface TopBarItem {
  id: string;
  icon: string;
  text: string;
  url?: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  topBar: {
    items: TopBarItem[];
    linkText: string;
    linkUrl: string;
    linkIcon: string;
  };
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  extraLinks: LinkItem[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  bottomLinks: LinkItem[];
  copyrightText: string;
  poweredBy: { text: string; label: string; url: string };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  seo: SeoData;
  paths: BreadcrumbPath[];
}

export interface GlobalUIData {
  breadcrumbLabel: string;
  breadcrumbImage: string;
  breadcrumbImageAlt: string;
  breadcrumbSeparatorIcon: string;
}

export interface NotFoundData {
  code: string;
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  seo: SeoData;
}

export interface HeroSlide {
  id: string;
  title: string;
  titleHighlight: string;
  text: string;
  place: string;
  image: string;
  imageAlt: string;
}

export interface SearchField {
  label: string;
  placeholder?: string;
  icon: string;
}

export interface HeroData {
  label: string;
  slides: HeroSlide[];
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  search: {
    label: string;
    destination: SearchField;
    tourType: SearchField;
    date: SearchField;
    guests: SearchField;
    guestOptions: string[];
    buttonText: string;
    buttonUrl: string;
  };
}

export interface PaginationData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
}

export interface AboutUsData extends HeadingData {
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  points: string[];
  buttonText: string;
  buttonUrl: string;
  founder: {
    name: string;
    role: string;
  };
}

export interface TourItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  imageAlt: string;
  days: number;
  groupSize: number;
  price: number;
  oldPrice?: number;
  url: string;
}

export interface ToursData extends HeadingData {
  detailsText: string;
  daysLabel: string;
  groupLabel: string;
  fromLabel: string;
  perPersonLabel: string;
  currency: string;
  filterLabel?: string;
  allLabel?: string;
  filters?: OptionItem[];
  pagination?: PaginationData;
  buttonText?: string;
  buttonUrl?: string;
  tourIds?: string[];
  items?: TourItem[];
}

export interface ExperienceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  tours: number;
  points: string[];
  url: string;
}

export interface ExperiencesData extends HeadingData {
  toursLabel: string;
  linkText: string;
  items?: ExperienceItem[];
}

export interface StatsData {
  image: string;
  imageAlt: string;
  items: { id: string; icon: string; value: number; suffix: string; label: string }[];
}

export interface WhyData extends HeadingData {
  image: string;
  imageAlt: string;
  badge: {
    icon: string;
    value: string;
    label: string;
  };
  items: IconCardItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  text: string;
  stars: number;
  trip: string;
}

export interface TestimonialsData extends HeadingData {
  previousLabel: string;
  nextLabel: string;
  rating: number;
  ratingText: string;
  items: TestimonialItem[];
}

export interface ReviewsData extends HeadingData {
  rating: number;
  ratingText: string;
  breakdown: { id: string; stars: number; percent: number }[];
  buttonText: string;
  buttonUrl: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  date: string;
  readTime: string;
  url: string;
}

export interface BlogsData extends HeadingData {
  readMoreText: string;
  buttonText?: string;
  buttonUrl?: string;
}

export interface BlogGridData {
  readMoreText: string;
  filterLabel: string;
  allLabel: string;
  filters: OptionItem[];
  items: BlogItem[];
}

export interface CtaData extends HeadingData {
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
}

export interface ValuesData extends HeadingData {
  items: IconCardItem[];
}

export interface TimelineData extends HeadingData {
  items: { id: string; year: string; title: string; text: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  speciality: string;
  image: string;
  imageAlt: string;
  socials: SocialLink[];
}

export interface TeamData extends HeadingData {
  buttonText?: string;
  buttonUrl?: string;
  items: TeamMember[];
}

export interface TourDetailData {
  category: string;
  title: string;
  location: string;
  rating: number;
  reviewsText: string;
  gallery: { id: string; image: string; imageAlt: string }[];
  facts: FactItem[];
  overview: {
    title: string;
    text: string;
    highlights: string[];
  };
  itinerary: {
    title: string;
    mealsLabel: string;
    stayLabel: string;
    items: { id: string; day: string; title: string; text: string; meals: string; stay: string }[];
  };
  included: {
    title: string;
    items: string[];
  };
  excluded: {
    title: string;
    items: string[];
  };
  booking: {
    fromLabel: string;
    currency: string;
    price: number;
    oldPrice: number;
    perPersonLabel: string;
    saveLabel: string;
    points: { id: string; icon: string; text: string }[];
    button: ButtonData;
    note: string;
    help: {
      icon: string;
      title: string;
      text: string;
      url: string;
    };
  };
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface ServicesData extends HeadingData {
  detailsText: string;
  items: ServiceItem[];
}

export interface ProcessData extends HeadingData {
  stepLabel: string;
  steps: IconCardItem[];
}

export interface ServiceOverviewData {
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  points: string[];
  highlights: { id: string; value: string; label: string }[];
  buttonText: string;
  buttonUrl: string;
  services: {
    title: string;
  };
  help: {
    icon: string;
    title: string;
    text: string;
    linkText: string;
    url: string;
  };
}

export interface ServiceIncludesData extends HeadingData {
  items: IconCardItem[];
}

export interface RelatedServicesData extends HeadingData {
  detailsText: string;
  serviceIds: string[];
}

export interface NewsletterData extends HeadingData {
  emailLabel: string;
  placeholder: string;
  buttonText: string;
  note: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface HotelItem {
  id: string;
  name: string;
  location: string;
  type: string;
  typeLabel: string;
  stars: number;
  rating: number;
  reviews: number;
  image: string;
  imageAlt: string;
  amenities: { id: string; icon: string; label: string }[];
  price: number;
  url: string;
}

export interface HotelsData extends HeadingData {
  /** the hotels page's pills by kind of stay */
  filterLabel?: string;
  allLabel?: string;
  filters?: OptionItem[];
  nightLabel: string;
  fromLabel: string;
  reviewsLabel: string;
  currency: string;
  /** each card's "Enquire" button */
  buttonText: string;
  /** the home page's button to every hotel */
  moreText?: string;
  moreUrl?: string;
  items?: HotelItem[];
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  place: string;
  image: string;
  imageAlt: string;
  tall: boolean;
}

export interface GalleryData extends HeadingData {
  /** the gallery page's pills by kind of place */
  filterLabel?: string;
  allLabel?: string;
  filters?: OptionItem[];
  /** the home page's button to the full gallery */
  buttonText?: string;
  buttonUrl?: string;
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  counterLabel: string;
  items?: GalleryItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FaqData extends HeadingData {
  categories?: OptionItem[];
  items: FaqItem[];
}

export interface BlogBlock {
  id: string;
  type: string;
  text?: string;
  items?: string[];
}

export interface BlogDetailData {
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  authorImage: string;
  authorImageAlt: string;
  title: string;
  image: string;
  imageAlt: string;
  blocks: BlogBlock[];
  tags: string[];
  shareLabel: string;
  shareLinks: SocialLink[];
  sidebar: {
    categoriesTitle: string;
    categories: { id: string; label: string; count: number; url: string }[];
    recentTitle: string;
    cta: {
      icon: string;
      title: string;
      text: string;
      buttonText: string;
      buttonUrl: string;
    };
  };
}

export interface FormField {
  label: string;
  placeholder?: string;
}

export interface ContactData extends HeadingData {
  id: string;
  map: {
    title: string;
    url: string;
  };
}

export interface EnquiryFormData {
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    trip: FormField;
    message: FormField;
  };
  tripOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface BookingData extends HeadingData {
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    tour: FormField;
    date: FormField;
    guests: FormField;
    message: FormField;
  };
  guestOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
  side: {
    title: string;
    items: IconCardItem[];
    help: {
      icon: string;
      title: string;
      text: string;
      url: string;
    };
  };
}

export interface PromisesData extends HeadingData {
  items: IconCardItem[];
  note: string;
}

export interface OpeningsData extends HeadingData {
  applyText: string;
  applyUrl: string;
  items: { id: string; title: string; team: string; location: string; type: string; text: string }[];
}

export interface TravelTipsData extends HeadingData {
  image: string;
  imageAlt: string;
  tabs: { id: string; icon: string; label: string; title: string; text: string; items: string[] }[];
}

export interface LegalItem {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface LegalData {
  updated: string;
  items: LegalItem[];
}

export interface SitemapData extends HeadingData {
  groups: { id: string; title: string; icon: string; links: LinkItem[] }[];
}

export interface VoyaraSections {
  Header?: { variants?: { TravelHeader1?: HeaderData } };
  Hero?: { variants?: { TravelHero1?: HeroData } };
  AboutUs?: { variants?: { TravelAboutUs1?: AboutUsData } };
  Tours?: { variants?: { TravelTours1?: ToursData; TravelTours2?: ToursData; TravelTours3?: ToursData } };
  Stats?: { variants?: { TravelStats1?: StatsData } };
  Why?: { variants?: { TravelWhy1?: WhyData } };
  Experiences?: { variants?: { TravelExperiences1?: ExperiencesData; TravelExperiences2?: ExperiencesData } };
  Testimonials?: { variants?: { TravelTestimonials1?: TestimonialsData } };
  Reviews?: { variants?: { TravelReviews1?: ReviewsData } };
  Blogs?: { variants?: { TravelBlogs1?: BlogsData; TravelBlogs2?: BlogsData } };
  Cta?: { variants?: { TravelCta1?: CtaData } };
  Values?: { variants?: { TravelValues1?: ValuesData; TravelValues2?: ValuesData } };
  Timeline?: { variants?: { TravelTimeline1?: TimelineData } };
  Team?: { variants?: { TravelTeam1?: TeamData } };
  TourDetail?: { variants?: { TravelTourDetail1?: TourDetailData } };
  Services?: { variants?: { TravelServices1?: ServicesData } };
  Process?: { variants?: { TravelProcess1?: ProcessData } };
  ServiceOverview?: { variants?: { TravelServiceOverview1?: ServiceOverviewData } };
  ServiceIncludes?: { variants?: { TravelServiceIncludes1?: ServiceIncludesData } };
  RelatedServices?: { variants?: { TravelRelatedServices1?: RelatedServicesData } };
  Newsletter?: { variants?: { TravelNewsletter1?: NewsletterData } };
  Hotels?: { variants?: { TravelHotels1?: HotelsData; TravelHotels2?: HotelsData } };
  Gallery?: { variants?: { TravelGallery1?: GalleryData; TravelGallery2?: GalleryData } };
  Faq?: { variants?: { TravelFaq1?: FaqData; TravelFaq2?: FaqData } };
  BlogGrid?: { variants?: { TravelBlogGrid1?: BlogGridData } };
  BlogDetail?: { variants?: { TravelBlogDetail1?: BlogDetailData } };
  Contact?: { variants?: { TravelContact1?: ContactData } };
  EnquiryForm?: { variants?: { TravelEnquiryForm1?: EnquiryFormData } };
  Booking?: { variants?: { TravelBooking1?: BookingData } };
  Promises?: { variants?: { TravelPromises1?: PromisesData } };
  Openings?: { variants?: { TravelOpenings1?: OpeningsData } };
  TravelTips?: { variants?: { TravelTravelTips1?: TravelTipsData } };
  LegalContent?: { variants?: { TravelLegal1?: LegalData; TravelLegal2?: LegalData; TravelLegal3?: LegalData } };
  Sitemap?: { variants?: { TravelSitemap1?: SitemapData } };
  NotFound?: { variants?: { TravelNotFound1?: NotFoundData } };
}

export interface CommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  aboutBreadcrumb: BreadcrumbData;
  toursBreadcrumb: BreadcrumbData;
  tourDetailBreadcrumb: BreadcrumbData;
  servicesBreadcrumb: BreadcrumbData;
  serviceDetailBreadcrumb: BreadcrumbData;
  experiencesBreadcrumb: BreadcrumbData;
  hotelsBreadcrumb: BreadcrumbData;
  galleryBreadcrumb: BreadcrumbData;
  teamBreadcrumb: BreadcrumbData;
  testimonialsBreadcrumb: BreadcrumbData;
  faqBreadcrumb: BreadcrumbData;
  blogBreadcrumb: BreadcrumbData;
  blogDetailBreadcrumb: BreadcrumbData;
  contactBreadcrumb: BreadcrumbData;
  bookNowBreadcrumb: BreadcrumbData;
  howItWorksBreadcrumb: BreadcrumbData;
  careersBreadcrumb: BreadcrumbData;
  travelGuideBreadcrumb: BreadcrumbData;
  privacyPolicyBreadcrumb: BreadcrumbData;
  termsAndConditionsBreadcrumb: BreadcrumbData;
  cancellationPolicyBreadcrumb: BreadcrumbData;
  sitemapBreadcrumb: BreadcrumbData;
  Footer: FooterData;
}

export interface TemplateComponentEntry {
  key: string;
  component: string;
}

export interface TemplateComponentsData {
  "template-1": {
    shared: {
      Header: string;
      Footer: string;
    };
    pages: Record<string, { components: TemplateComponentEntry[] }>;
  };
}

export interface VoyaraTemplateData {
  common: CommonData;
  categories: {
    TravelTourism: {
      sections: VoyaraSections;
      templateComponents: TemplateComponentsData;
    };
  };
}
