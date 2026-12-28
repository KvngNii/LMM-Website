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
export type Case = {
  client: string;
  kind: string;
  stat: string;
  statLabel: string;
  copy: string;
  image: string;
  alt: string;
  pos?: string;
  links: CaseLink[];
};

// Case studies and links come from the LMM 2027 proposal. Images are placeholders cut from that
// document, to be swapped for the original high resolution files.
export const cases: Case[] = [
  {
    client: "One Africa",
    kind: "Crowdfunding campaign for Repaired Nations",
    stat: "$11K+",
    statLabel: "raised in 40 days",
    copy: "We rebranded the campaign, produced a documentary style film and 3D renderings, and ran the fundraising campaign end to end.",
    image: "/work/africa-post.webp",
    alt: "The One Africa Project campaign graphic: a thatched round house with the line Invest in the Future of Africa.",
    links: [{ label: "Watch the campaign film", href: "https://drive.google.com/file/d/1xxKFe3RE9XHWnNhJuwGG4emzg-WbCLKn/view?usp=share_link" }],
  },
  {
    client: "A Holy Culture Christmas",
    kind: "Album campaign",
    stat: "",
    statLabel: "",
    copy: "One campaign identity, rollout strategy and creative direction that brought multiple artists and releases together, from music video to merch.",
    image: "/work/covers/cover-05.webp",
    alt: "Single cover for A Holy Culture Christmas: a gloved hand holding a cassette tape against a blue sky.",
    links: [{ label: "Watch the music video", href: "https://youtu.be/8di3XdR2ZLQ?si=m93mNV8Y9JFkftni" }],
  },
  {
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
  },
  {
    client: "The Reconnect",
    kind: "Event campaign for Holy Culture Radio",
    stat: "1,200+",
    statLabel: "event registrations",
    copy: "Event concept, content strategy, social and email rollout and community partnerships. 50+ young people also signed up for a partner church’s youth group.",
    image: "/work/reconnect.webp",
    alt: "The Reconnect, January 2026: where faith, culture and community collide.",
    links: [{ label: "Watch the recap", href: "https://www.youtube.com/watch?v=UjliBiDwr08" }],
  },
  {
    client: "JAELL",
    kind: "Luxury clothing line launch",
    stat: "$8.7K",
    statLabel: "in the first 15 days of pre launch",
    copy: "We wrote and automated the email campaigns and built messaging and visuals that matched her luxury positioning, so she could stay on fulfilment.",
    image: "/work/jaell.webp",
    alt: "A founder in a denim set standing on stone steps in front of a wooden door.",
    pos: "50% 30%",
    links: [],
  },
  {
    client: "Buds & Bloom",
    kind: "Digital product pre launch",
    stat: "266",
    statLabel: "organic signups in 2 weeks",
    copy: "Messaging and content, with no ads, to test international demand for a wedding planner’s first digital product.",
    image: "/work/buds-bloom.webp",
    alt: "The founder of Buds & Bloom seated beside a tall plant.",
    pos: "50% 18%",
    links: [],
  },
];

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
