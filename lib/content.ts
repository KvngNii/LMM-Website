export const heroWords = ["convert", "last", "grow", "lead"];

export const costRoles = [
  { role: "Marketing Strategist", range: "$3,000 to $6,000" },
  { role: "Social Media Manager", range: "$2,000 to $4,000" },
  { role: "Content Creator", range: "$2,500 to $5,000" },
  { role: "Designer", range: "$1,500 to $3,000" },
  { role: "Ads Manager", range: "$1,000 to $3,000" },
  { role: "Email Specialist", range: "$1,000 to $2,500" },
];

export type Service = {
  title: string;
  lead: string;
  points: string[];
  price?: string;
  image: string;
  pos?: string;
};

export const services: Service[] = [
  {
    title: "Brand development",
    lead: "Strategy, messaging, positioning and a visual identity that makes your work impossible to mistake for anyone else’s.",
    points: [
      "Brand strategy and positioning",
      "Custom logo, colour and typography system",
      "Mini brand guide for consistent use",
      "Social profile and launch assets",
    ],
    price: "Complete rebrand from $3,500",
    image: "/work/boards/lebenam.webp",
    pos: "50% 50%",
  },
  {
    title: "Social media and content",
    lead: "Planning, scripting, shooting and publishing, so your brand shows up every week and sounds like you.",
    points: [
      "Monthly content calendar and planning",
      "Up to 20 posts a month on three platforms",
      "One monthly content shoot",
      "Monthly performance report and strategy call",
    ],
    price: "From $2,000 a month",
    image: "/work/africa-social.webp",
    pos: "50% 50%",
  },
  {
    title: "Websites and funnels",
    lead: "Conversion focused sites, landing pages and lead capture that turn attention into enquiries.",
    points: [
      "Custom design and development, up to five core pages",
      "Conversion focused website copywriting",
      "Lead capture and email integration",
      "Foundational on page SEO",
    ],
    image: "/work/gari-website.webp",
    pos: "50% 50%",
  },
  {
    title: "Ads, email and SMS",
    lead: "Paid social, newsletters and automated sequences that keep your audience warm and your offers moving.",
    points: [
      "Paid social campaigns and ad creative",
      "Audience targeting and retargeting",
      "Newsletters and automated sequences",
      "Launch, promotion and event marketing",
    ],
    image: "/work/africa-ad.webp",
    pos: "50% 50%",
  },
  {
    title: "Documentary and campaigns",
    lead: "Story led film and campaign work that preserves your impact and gives your people something to rally behind.",
    points: [
      "Story development and creative direction",
      "Up to two production days and three interviews",
      "A 7 to 12 minute documentary and trailer",
      "Short form edits and promotional clips",
    ],
    price: "From $4,000",
    image: "/work/gari-farmer.webp",
    pos: "50% 40%",
  },
  {
    title: "Consulting and coaching",
    lead: "Marketing guidance and team training for leaders who want to run the work themselves, with a clear plan.",
    points: [
      "Marketing consulting",
      "Team training",
      "Funnel and offer reviews",
      "Roadmaps your team can follow",
    ],
    image: "/work/boards/lead-from-within.webp",
    pos: "50% 50%",
  },
];

export type CaseLink = { label: string; href: string };
export type CaseResult = { figure?: string; label: string };
export type CaseImage = { src: string; alt: string; w: number; h: number };
export type Case = {
  slug: string;
  /** One line hook for the top of the case study page. */
  headline: string;
  client: string;
  kind: string;
  stat: string;
  statLabel: string;
  /** Short line for the card on the home page. */
  copy: string;
  /** Card image on the home page, cropped with `pos`. */
  image: string;
  alt: string;
  pos?: string;
  links: CaseLink[];
  /** Case study page. The proposal text is the source for every line below. */
  objective: string;
  challenge: string;
  didLead: string;
  did: string[];
  /** A figure is shown big, with the label under it. Without one the label stands alone. */
  results: CaseResult[];
  /** First image is the page hero, the rest fill the gallery. */
  gallery: CaseImage[];
};

// Case studies and links come from the LMM 2027 proposal. Images are placeholders cut from that
// document, to be swapped for the original high resolution files.
export const mayOne: Case = {
  slug: "may-one",
    headline: "More than doubling monthly revenue to fund a clinic move, without ads.",
  client: "May One",
  kind: "Sports medicine clinic",
  stat: "$30K+",
  statLabel: "in 30 days",
  copy: "A premium membership offer, 3D visuals and a content and email strategy that more than doubled monthly revenue, without ads.",
  image: "/work/may-one.webp",
  alt: "May One 2.0 Founders Membership: the clinic reception with the May One name on the wall.",
  links: [],
  objective: "Help May One generate an additional $20K in revenue to support their clinic relocation, by building an offer and strategy that would drive fast results from their existing audience.",
  challenge: "The founder was preparing to move into a new space, but monthly revenue had stalled. With only $8K to $10K coming in each month, she needed to more than double that quickly, and without ads.",
  didLead: "LMM became her full service marketing team.",
  did: [
    "Built a premium membership offer",
    "Produced 3D visuals",
    "Launched a content strategy to drive urgency and sales",
    "Created a social media and email marketing strategy",
  ],
  results: [
    { figure: "$19,690", label: "from premium offers" },
    { figure: "$11,000", label: "from drop ins and recurring services" },
    { figure: "$30,690", label: "in total, within 30 days" },
  ],
  gallery: [{ src: "/work/may-one.webp", alt: "May One 2.0 Founders Membership: the clinic reception with the May One name on the wall.", w: 440, h: 440 }],
};

export const cases: Case[] = [
  {
    slug: "one-africa",
    headline: "Turning a vision for Ghana into a campaign people could back.",
    client: "One Africa",
    kind: "Crowdfunding campaign for Repaired Nations",
    stat: "$11K+",
    statLabel: "raised in 40 days",
    copy: "We rebranded the campaign, produced a documentary style film and 3D renderings, and ran the fundraising campaign end to end.",
    image: "/work/africa-post.webp",
    alt: "The One Africa Project campaign graphic: a thatched round house with the line Invest in the Future of Africa.",
    links: [{ label: "Watch the campaign film", href: "https://drive.google.com/file/d/1xxKFe3RE9XHWnNhJuwGG4emzg-WbCLKn/view?usp=share_link" }],
    objective: "Help Repaired Nations launch the One Africa Project and turn an ambitious vision for their Ghana property into a campaign people could see, understand and financially support.",
    challenge: "Repaired Nations had a powerful vision, but needed the branding, storytelling and visual assets to communicate what they were building and mobilise their community.",
    didLead: "LMM became their full service marketing team.",
    did: [
      "Rebranded the campaign and digital presence",
      "Produced a documentary style campaign film",
      "Created 3D renderings to bring the future vision to life",
      "Developed and managed the fundraising campaign",
      "Led campaign messaging, content and creative direction",
    ],
    results: [
      { figure: "$11,000", label: "raised through the campaign" },
      { label: "A cohesive, marketable brand experience" },
      { label: "Documentary and 3D assets that helped audiences picture the project’s future" },
    ],
    gallery: [
      { src: "/work/africa-3d-restaurant.webp", alt: "3D rendering of the One Africa project in Ghana, produced by LMM for Repaired Nations.", w: 925, h: 521 },
      { src: "/work/africa-3d-room.webp", alt: "3D rendering of a guest room inside a thatched round house, with warm clay walls and two beds.", w: 800, h: 500 },
      { src: "/work/africa-social.webp", alt: "The Repaired Nations Instagram profiles before and after the social media transformation.", w: 810, h: 526 },
      { src: "/work/africa-post.webp", alt: "The One Africa Project campaign graphic: a thatched round house with the line Invest in the Future of Africa.", w: 432, h: 432 },
      { src: "/work/africa-ad.webp", alt: "Campaign ad asking: Interested in investing in Ghana?", w: 324, h: 324 },
    ],
  },
  {
    slug: "a-holy-culture-christmas",
    headline: "One campaign for many artists, from first idea to public launch.",
    client: "A Holy Culture Christmas",
    kind: "Album campaign",
    stat: "",
    statLabel: "",
    copy: "One campaign identity, rollout strategy and creative direction that brought multiple artists and releases together, from music video to merch.",
    image: "/work/covers/cover-05.webp",
    alt: "Single cover for A Holy Culture Christmas: a gloved hand holding a cassette tape against a blue sky.",
    links: [{ label: "Watch the music video", href: "https://youtu.be/8di3XdR2ZLQ?si=m93mNV8Y9JFkftni" }],
    objective: "Turn A Holy Culture Christmas into a cohesive seasonal campaign that could bring multiple artists, releases, visuals and promotional moments together under one creative direction.",
    challenge: "With multiple artists and moving pieces involved, the project needed one clear campaign identity, a rollout strategy and a team overseeing execution from concept through release.",
    didLead: "LMM led the campaign from strategy to execution.",
    did: [
      "Developed the campaign branding, mood board and creative direction",
      "Built the campaign strategy, content strategy and rollout calendar",
      "Managed artist coordination and campaign execution",
      "Directed music video content",
      "Led video editing and campaign creative",
      "Managed the social media and digital rollout",
    ],
    results: [
      { label: "One cohesive campaign built around multiple artists and releases" },
      { label: "A unified visual identity across music, video and digital content" },
      { label: "The full rollout managed from creative development through public launch" },
    ],
    gallery: [{ src: "/work/covers/cover-05.webp", alt: "Single cover for A Holy Culture Christmas: a gloved hand holding a cassette tape against a blue sky.", w: 600, h: 600 }],
  },
  {
    slug: "madam-lucy-gari",
    headline: "A brand and a story to match more than a decade of gari making.",
    client: "Madam Lucy Gari",
    kind: "Rebranding, documentary and website",
    stat: "",
    statLabel: "",
    copy: "A market ready brand, a documentary about her story, her products and her community, and a redesigned website for a Ghanaian gari business.",
    image: "/work/gari-products.webp",
    alt: "Packs of Madam Lucy Gari in beetroot, turmeric, original and herb flavours, surrounded by ingredients.",
    links: [
      { label: "Watch the documentary", href: "https://drive.google.com/file/d/1oCj4GYs_u7NaYLQaPQU5OR4IhLFHesI6/view?usp=share_link" },
      { label: "Visit the website", href: "https://madam-lucy.vercel.app/" },
    ],
    objective: "Reposition Madam Lucy Gari with a professional brand and a compelling story that honours its Ghanaian roots while preparing the business for greater visibility, funding and growth.",
    challenge: "Madam Lucy had spent more than a decade producing gari from cassava grown in Ghana’s Eastern Region, but the brand and its presentation did not fully reflect the quality, innovation or story behind the business. She needed a stronger identity and a story that could introduce her products to a larger audience and support the next stage of growth.",
    didLead: "LMM became her full service marketing team.",
    did: [
      "Developed a refreshed brand identity",
      "Repositioned the brand and its messaging",
      "Produced a documentary highlighting her story and process",
      "Developed campaign messaging and creative assets",
    ],
    results: [
      { label: "A refreshed, market ready brand with clearer positioning" },
      { label: "Stronger brand storytelling" },
      { label: "A documentary showcasing her story, her products and her community impact" },
    ],
    gallery: [
      { src: "/work/gari-farmer.webp", alt: "A woman in a green Madam Lucy Gari shirt and hairnet standing in a cassava field.", w: 1089, h: 726 },
      { src: "/work/gari-products.webp", alt: "Packs of Madam Lucy Gari in beetroot, turmeric, original and herb flavours, surrounded by ingredients.", w: 580, h: 435 },
      { src: "/work/gari-website.webp", alt: "The redesigned Madam Lucy Gari website, with the headline Gari, but better.", w: 772, h: 396 },
    ],
  },
  {
    slug: "the-reconnect",
    headline: "An event that brought youth, artists and community back to the Church.",
    client: "The Reconnect",
    kind: "Event campaign for Holy Culture Radio",
    stat: "1,200+",
    statLabel: "event registrations",
    copy: "Event concept, content strategy, social and email rollout and community partnerships. 50+ young people also signed up for a partner church’s youth group.",
    image: "/work/reconnect.webp",
    alt: "The Reconnect, January 2026: where faith, culture and community collide.",
    links: [{ label: "Watch the recap", href: "https://www.youtube.com/watch?v=UjliBiDwr08" }],
    objective: "Drive awareness and registrations for The Reconnect while creating a high impact, in person experience that reconnects youth, artists and community back to the Church.",
    challenge: "Many youth and creatives feel disconnected from the Church, and traditional outreach methods are not effectively engaging culture. The goal was to build momentum, drive attendance and create an experience that felt relevant, welcoming and spiritually grounded.",
    didLead: "LMM led the full campaign strategy and execution.",
    did: [
      "Developed the event concept and positioning",
      "Built a content strategy to drive awareness and engagement",
      "Executed social media marketing and rollout",
      "Managed email marketing and audience communication",
      "Created partnerships to support community reach",
    ],
    results: [
      { figure: "1,200+", label: "event registrations" },
      { figure: "50+", label: "young people signed up for a partner church’s youth group" },
      { figure: "6", label: "panelists engaged in the experience" },
      { figure: "7", label: "artists engaged in the experience" },
    ],
    gallery: [{ src: "/work/reconnect.webp", alt: "The Reconnect, January 2026: where faith, culture and community collide.", w: 720, h: 360 }],
  },
  {
    slug: "jaell",
    headline: "A luxury launch carried by a team working behind the scenes.",
    client: "JAELL",
    kind: "Luxury clothing line launch",
    stat: "$8.7K",
    statLabel: "in the first 15 days of pre launch",
    copy: "We wrote and automated the email campaigns and built messaging and visuals that matched her luxury positioning, so she could stay on fulfilment.",
    image: "/work/jaell.webp",
    alt: "A founder in a denim set standing on stone steps in front of a wooden door.",
    pos: "50% 30%",
    links: [],
    objective: "Provide full marketing support for the launch of JAELL’s new collection by becoming the dependable, behind the scenes team that could carry out her vision and help her hit her revenue goals.",
    challenge: "The founder had the product and the passion but lacked the capacity. Managing content, email and launch strategy alone was draining her time and energy and causing her to fall behind.",
    didLead: "As her dedicated team, LMM handled the entire pre launch rollout.",
    did: [
      "Wrote and automated her email campaigns to convert new leads",
      "Developed brand aligned messaging and visuals that matched her luxury positioning",
    ],
    results: [
      { figure: "$8,700", label: "in online sales in the first 15 days" },
      { label: "More email subscribers and stronger community engagement" },
      { label: "A stress free launch that let the founder stay focused on fulfilment and vision" },
    ],
    gallery: [{ src: "/work/jaell.webp", alt: "A founder in a denim set standing on stone steps in front of a wooden door.", w: 468, h: 586 }],
  },
  {
    slug: "buds-and-bloom",
    headline: "Testing global demand for a first digital product, with organic content only.",
    client: "Buds & Bloom",
    kind: "Digital product pre launch",
    stat: "266",
    statLabel: "organic signups in 2 weeks",
    copy: "Messaging and content, with no ads, to test international demand for a wedding planner’s first digital product.",
    image: "/work/buds-bloom.webp",
    alt: "The founder of Buds & Bloom seated beside a tall plant.",
    pos: "50% 18%",
    links: [],
    objective: "Help a wedding planner expand her business internationally by building momentum for her first digital product and validating global demand through organic content.",
    challenge: "She had the vision to grow beyond local weddings and step into the digital space, but needed a way to attract an international audience without heavy ad spend. Launching a new offer meant finding the right message, creating consistent content and proving that her expertise could resonate with brides and planners worldwide.",
    didLead: "We created a pre launch system focused on organic growth.",
    did: [
      "Crafted messaging that highlighted her expertise and global vision",
      "Built content designed to educate, inspire and convert signups",
      "Engaged her audience consistently to build trust and momentum",
    ],
    results: [
      { figure: "266", label: "new signups in 2 weeks, all organic and with no ads" },
      { label: "Proof of international interest in her digital product" },
      { label: "A strong foundation to scale beyond wedding planning into education and global resources" },
    ],
    gallery: [{ src: "/work/buds-bloom.webp", alt: "The founder of Buds & Bloom seated beside a tall plant.", w: 1195, h: 1792 }],
  },
];

/** Every case that has its own page, featured one first. */
export const caseStudies: Case[] = [mayOne, ...cases];

export type Identity = { name: string; kind: string; place: string; image: string; w: number; h: number; alt: string };

export const identities: Identity[] = [
  { name: "Lebenam Skin", kind: "Luxury spa", place: "Accra, Ghana", image: "/work/boards/lebenam.webp", w: 1400, h: 1278, alt: "Lebenam Skin brand board: logo in cream, black and green, a patterned gift box, stationery and a colour palette." },
  { name: "Holy Culture", kind: "Radio station on SiriusXM", place: "Philadelphia, Pennsylvania", image: "/work/boards/holy-culture.webp", w: 1400, h: 1372, alt: "Holy Culture brand board: logo breakdown, street campaign, social profile and merch." },
  { name: "The Culture Morning Show", kind: "Morning show", place: "Philadelphia, Pennsylvania", image: "/work/boards/culture-morning-show.webp", w: 1400, h: 1384, alt: "The Culture Morning Show identity in red: show artwork, a branded studio, hoodies and a microphone." },
  { name: "Lead From Within", kind: "Business consulting", place: "Phoenix, Arizona", image: "/work/boards/lead-from-within.webp", w: 1400, h: 1133, alt: "Lead From Within brand board: logo variations, stationery, devices, mugs and bottles." },
  { name: "The Leader I Needed", kind: "Leadership podcast", place: "Delaware", image: "/work/boards/leader-i-needed.webp", w: 1141, h: 1447, alt: "The Leader I Needed podcast identity: player artwork, logo lockups and a blue colour scheme." },
  { name: "Kovene", kind: "Entrepreneur community", place: "Phoenix, Arizona", image: "/work/boards/kovene.webp", w: 1400, h: 1367, alt: "Kovene brand board: logo variations, stationery, a candle and a leather notebook." },
];

export const covers = Array.from({ length: 12 }, (_, i) => `/work/covers/cover-${String(i + 1).padStart(2, "0")}.webp`);

// Names are read from the marks themselves; empty alt where the mark is not clearly legible.
export const clientLogos: { src: string; w: number; h: number; alt: string }[] = [
  { src: "l00", w: 130, h: 146, alt: "Holy Culture Records" },
  { src: "l01", w: 112, h: 113, alt: "Madam Lucy Gari" },
  { src: "l02", w: 133, h: 52, alt: "Repaired Nations" },
  { src: "l03", w: 135, h: 135, alt: "Tea Moss" },
  { src: "l04", w: 236, h: 153, alt: "Lavender Cavern" },
  { src: "l05", w: 141, h: 144, alt: "" },
  { src: "l06", w: 138, h: 139, alt: "Black Dot Coffee Bar" },
  { src: "l07", w: 139, h: 112, alt: "May One" },
  { src: "l11", w: 136, h: 160, alt: "" },
  { src: "l12", w: 242, h: 77, alt: "GoCreative Hub" },
  { src: "l14", w: 172, h: 134, alt: "Hayden Singleton LLC" },
  { src: "l15", w: 215, h: 81, alt: "Holy Culture Radio" },
  { src: "l16", w: 225, h: 106, alt: "HomeMed" },
  { src: "l17", w: 156, h: 157, alt: "Grindaholics Anonymous" },
  { src: "l18", w: 151, h: 150, alt: "Lead From Within" },
  { src: "l19", w: 176, h: 135, alt: "Kovene" },
  { src: "l20", w: 141, h: 190, alt: "Lebenam Skin" },
  { src: "l21", w: 160, h: 210, alt: "The Secret Place Ministries" },
  { src: "l22", w: 215, h: 71, alt: "GHOG" },
  { src: "l23", w: 415, h: 101, alt: "Wonder Styles" },
].map((l) => ({ ...l, src: `/work/logos/${l.src}.webp` }));

export const team = [
  { name: "Loren La’Vitta", role: "Founder and CEO", img: "/team/loren.webp", pos: "50% 22%" },
  { name: "Nii Hammond", role: "Partner and Director of Operations", img: "/team/nii.webp", pos: "50% 25%" },
  { name: "Chris", role: "Creative Director", img: "/team/chris.webp", pos: "50% 25%" },
  { name: "Elikem", role: "Director of Brand Voice", img: "/team/elikem.webp", pos: "46% 30%" },
  { name: "AY", role: "Multimedia Specialist", img: "/team/ay.webp", pos: "50% 25%" },
];
