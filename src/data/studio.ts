export const email = 'thergfriends@gmail.com'
export const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/sk.raza786/' },
  { name: 'Discord', url: 'https://discord.gg/HuqkEk3M5f' },
  { name: 'YouTube', url: 'https://www.youtube.com/@unpluggedthoughtss/shorts' },
]
export const nav = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['work', 'Work'], ['process', 'Process']] as const
export const services = [
  { name: 'Video Editing', title: 'Every frame matters.', description: 'From the first cut to the final grade, we make every second earn its place.', deliverables: ['Long-form YouTube & documentaries', 'Reels, Shorts & talking-head edits', 'Podcasts & motion graphics', 'Color grading & sound design'], art: 'timeline' },
  { name: 'Content Creation', title: 'Made to stand out.', description: 'Platform-native content that feels like you and gives people a reason to stop scrolling.', deliverables: ['Content ideation & scripting', 'Creative direction & planning', 'Social creatives & repurposing'], art: 'content' },
  { name: 'Social Media Marketing', title: 'Turn attention into action.', description: 'A clear strategy for showing up consistently and reaching the people who matter.', deliverables: ['Audience research & platform strategy', 'Content calendars & campaigns', 'Platform optimization & performance analysis'], art: 'analytics' },
  { name: 'Branding & Design', title: 'Be impossible to ignore.', description: 'A visual identity people can recognize before they even read the name.', deliverables: ['Visual identity, logos & brand guidelines', 'YouTube thumbnails & channel banners', 'Social graphics & campaign assets'], art: 'branding' },
  { name: 'Digital Growth', title: 'Create smarter. Grow stronger.', description: 'Make better-informed decisions about what to create, where to share it, and what to improve.', deliverables: ['Growth strategy & audience positioning', 'Creator branding & channel optimization', 'Content distribution & performance optimization'], art: 'growth' },
  { name: 'Gaming & Minecraft', title: 'Level up your content.', description: 'High-energy edits and sharp storytelling that bring viewers right into the game.', deliverables: ['Minecraft, SMP & survival challenges', 'Gaming montages & stream highlights', 'Gaming thumbnails & cinematic gaming edits'], art: 'gaming' },
]
export const filters = ['All', 'Long-Form', 'Short-Form', 'Gaming & Minecraft', 'Motion Graphics', 'Thumbnails', 'Social Media'] as const
export type Filter = typeof filters[number]
export type Project = { title: string; label: string; tags: Filter[]; image: string; file?: string; preview?: boolean; youtube?: string; author?: string; source: string; description: string; deliverables: string[]; vertical?: boolean; service: string }
const bright = 'https://brightstreammedia.my.canva.site/'
const harry = 'https://rohanportfoliodm.my.canva.site/harryedits'
const minecraft = 'https://p43rfwe.my.canva.site/minecraft-portfolio'
export const projects: Project[] = [
  { title: 'Reckoning: Episode 8', label: 'Cinematic edit / VALORANT', tags: ['Gaming & Minecraft', 'Motion Graphics'], image: 'reckoning', file: 'reckoning', preview: true, source: harry, description: 'A cinematic edit of the VALORANT Episode 8 trailer centered on Omen. Sharp transitions, deliberate pacing, and a darker grade keep the focus on the character.', deliverables: ['Cinematic montage', 'Pacing & transitions', 'Color grading & effects'], service: 'Video Editing' },
  { title: 'Magnates Media', label: 'Documentary-style edit', tags: ['Long-Form', 'Motion Graphics'], image: 'magnates', file: 'magnates', preview: true, source: bright, description: 'A documentary-style segment from the Magnates Media section of the portfolio. Archival imagery and graphic transitions give a narrated story a clear visual rhythm.', deliverables: ['Documentary-style video edit', 'Archival image treatment', 'Graphic transitions'], service: 'Video Editing' },
  { title: 'Shorts — Cinematic Cut', label: 'Vertical video / Social edit', tags: ['Short-Form', 'Social Media'], image: 'short-form', file: 'short-form', vertical: true, preview: true, source: bright, description: 'A vertical edit from the Shorts collection. The 9:16 composition and fast cuts are designed for a mobile viewing experience.', deliverables: ['Vertical video editing', '9:16 social export'], service: 'Video Editing' },
  { title: 'EPIC Lucky Block Battle vs the WITHER!', label: 'Long-form / Minecraft', tags: ['Long-Form', 'Gaming & Minecraft'], image: 'lucky-block', youtube: 'AjlqIupye2M', author: 'Raza Gaming', source: bright, description: 'A long-form Minecraft challenge featured in the source portfolio. Watch Raza Gaming’s Lucky Block battle against the Wither on YouTube.', deliverables: ['Long-form gaming video', 'YouTube thumbnail'], service: 'Gaming & Minecraft' },
  { title: 'Global Wealth', label: 'Motion graphics / Explainer', tags: ['Motion Graphics'], image: 'motion', file: 'motion', source: bright, description: 'A short graphics-led sequence that uses a stepped pyramid and animated type to visualize wealth distribution.', deliverables: ['Motion graphics sequence', 'Animated typography', 'Visual explainer'], service: 'Video Editing' },
  { title: 'Palworld: Jetragon Boss', label: 'Thumbnail / Gaming', tags: ['Thumbnails', 'Gaming & Minecraft'], image: 'palworld', source: bright, description: 'A gaming thumbnail from the source portfolio, with a large character silhouette, bold type, and a clear focal point for the YouTube feed.', deliverables: ['YouTube thumbnail', 'Graphic composition & typography'], service: 'Branding & Design' },
  { title: 'Minecraft Portfolio — Vertical Edit', label: 'Short-form / Minecraft', tags: ['Short-Form', 'Gaming & Minecraft', 'Social Media'], image: 'minecraft-short', file: 'minecraft-short', vertical: true, preview: true, source: minecraft, description: 'A short-form gaming sample from the Minecraft portfolio, featuring in-game footage and on-screen captions in a vertical cut.', deliverables: ['Gameplay editing', 'Caption treatment', '9:16 social export'], service: 'Gaming & Minecraft' },
]
export const benefits = [
  ['Built for attention.', 'We make every cut, transition, and visual decision with the audience experience in mind.'],
  ['Strategy meets creativity.', 'We connect visual storytelling with what you want your content and brand to achieve.'],
  ['One creative ecosystem.', 'Editing, design, branding, and marketing work together under one creative direction.'],
  ['Made for your vision.', 'No cookie-cutter approach. We shape every project around your identity, audience, and goals.'],
]
export const steps = [
  ['Discover', 'We get to know your goals, your audience, and what you want to make.'],
  ['Strategize', 'We agree on a creative direction, visual style, and a plan for getting there.'],
  ['Create', 'We develop the edits, designs, and content that bring your idea to life.'],
  ['Refine & Deliver', 'We work through your feedback and deliver polished work ready for your platforms.'],
]
