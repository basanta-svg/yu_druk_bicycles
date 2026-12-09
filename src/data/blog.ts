// Blog posts. Content is written as simple blocks so the article page can style each kind.
// Images are Unsplash photo ids (see unsplash() in lib/format.ts), all checked for third-party logos.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO date
  author: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "riding-dochula-pass-beginners-guide",
    title: "Riding Dochula: a beginner's guide to the pass",
    date: "2026-09-26",
    author: "Karma, YuDruk Workshop",
    image: "1471506480208-91b3a4cc78be",
    imageAlt: "A cyclist climbing a quiet mountain road between green hills",
    excerpt:
      "The 22 km climb from Thimphu to Dochula is the ride every local cyclist talks about. Here's how to pace it, what to bring and when to go.",
    content: [
      {
        type: "p",
        text: "Dochula sits at about 3,100 metres, roughly 22 km and 750 metres of climbing from the edge of Thimphu. It is not steep for long, but it is long — and the altitude means your legs and lungs will notice it more than the numbers suggest. Done sensibly, it's one of the most rewarding rides in the country.",
      },
      { type: "h2", text: "Pace it like a long day, not a race" },
      {
        type: "p",
        text: "The most common mistake is starting too hard on the first ramps out of town. Pick an effort where you can still talk in full sentences and hold it. If you have gears to spare, use them — spinning a lighter gear saves your knees and leaves energy for the final kilometres, where the gradient eases but the air is thinner.",
      },
      {
        type: "list",
        items: [
          "Allow 1.5–3 hours for the climb, depending on fitness and stops.",
          "Eat something small every 30–40 minutes, even if you don't feel hungry.",
          "Stop at the halfway tea stalls if you need to — nobody is timing you.",
        ],
      },
      { type: "h2", text: "What to bring" },
      {
        type: "list",
        items: [
          "Two full bottles of water, plus a little cash for tea at the top.",
          "A windproof or light rain jacket — the temperature drops quickly at the pass.",
          "Front and rear lights; clouds can roll in and visibility falls fast.",
          "A spare tube, tyre levers, a mini pump and a basic multitool.",
        ],
      },
      {
        type: "tip",
        title: "Workshop tip",
        text: "Check your brake pads before you go. The descent back to Thimphu is long and fast, and worn pads overheat. If you're unsure, bring the bike in — a pad check takes us five minutes.",
      },
      { type: "h2", text: "Best time to ride" },
      {
        type: "p",
        text: "Early mornings from October to December usually give clear views of the Himalayan range from the 108 chortens. Spring is lovely too. In the monsoon months, start early, expect wet roads and give trucks plenty of room on the bends.",
      },
      { type: "quote", text: "Ride up for the view, ride down for the grin — but always ride down slower than you think you need to." },
    ],
  },
  {
    slug: "service-your-drivetrain-at-home",
    title: "How to service your drivetrain at home",
    date: "2026-09-18",
    author: "Pema, Head Mechanic",
    image: "1687203627800-da3fb4db92eb",
    imageAlt: "Close-up of a bike chain running over a rear sprocket",
    excerpt:
      "A clean, well-lubed chain shifts better, lasts longer and makes every ride quieter. Twenty minutes and a few basic tools are all you need.",
    content: [
      {
        type: "p",
        text: "Dusty roads in the dry season and mud in the monsoon are hard on chains and cassettes. A dirty drivetrain wears out faster, shifts poorly and wastes your effort. The good news: a basic clean and lube at home is quick and easy.",
      },
      { type: "h2", text: "What you'll need" },
      {
        type: "list",
        items: [
          "A bucket of warm, soapy water and an old toothbrush or stiff brush.",
          "A bike-specific degreaser (or a mild, biodegradable one).",
          "Clean rags, and chain lube suited to the season — wet lube for monsoon, dry lube for winter.",
          "Optional: a chain-checker tool to measure wear.",
        ],
      },
      { type: "h2", text: "Step by step" },
      {
        type: "list",
        items: [
          "Shift to the smallest rear cog so the chain is relaxed.",
          "Apply degreaser to the chain, cassette and chainrings; let it sit for a couple of minutes.",
          "Scrub with the brush, paying attention to the jockey wheels on the rear derailleur.",
          "Rinse gently with water — never point a pressure washer at the bearings.",
          "Dry everything thoroughly with a rag, then let it air-dry for ten minutes.",
          "Apply one drop of lube to each chain roller while backpedalling, then wipe off the excess.",
        ],
      },
      {
        type: "tip",
        title: "Less is more",
        text: "Excess lube attracts grit and turns into grinding paste. After lubing, wipe the outside of the chain until it looks almost dry — the lube that matters is inside the rollers.",
      },
      { type: "h2", text: "When to replace the chain" },
      {
        type: "p",
        text: "Chains stretch as they wear. Replacing a worn chain early protects your cassette and chainrings, which are far more expensive. As a rough guide, check every 1,000–1,500 km — or bring your bike in and we'll measure it for free.",
      },
    ],
  },
  {
    slug: "five-tips-for-your-first-group-ride",
    title: "Five tips for your first group ride",
    date: "2026-08-30",
    author: "Sonam, Ride Leader",
    image: "1516147697747-02adcafd3fda",
    imageAlt: "Three road cyclists riding close together in a black-and-white photo",
    excerpt:
      "Riding with a group is safer, more social and surprisingly faster. These five simple habits will make your first group ride smooth and fun.",
    content: [
      {
        type: "p",
        text: "Our Saturday morning shop rides welcome everyone, from first-timers to seasoned riders. If you've never ridden in a group, it can feel a little intimidating. It doesn't need to be — a few habits go a long way.",
      },
      { type: "h2", text: "1. Hold your line" },
      {
        type: "p",
        text: "Ride predictably in a straight line and avoid sudden swerves. The riders around you are reacting to what you do, so smooth and steady is the goal.",
      },
      { type: "h2", text: "2. Point out hazards" },
      {
        type: "p",
        text: "Potholes, gravel and loose stones are common on our roads. Point down at hazards and call them out so riders behind you have time to react.",
      },
      { type: "h2", text: "3. Don't half-wheel" },
      {
        type: "p",
        text: "When riding side by side, keep your front wheel level with your partner's rather than half a wheel ahead. It keeps the pace even and the group together.",
      },
      { type: "h2", text: "4. Brake gently and talk" },
      {
        type: "p",
        text: "Feather your brakes instead of grabbing them, and say \"slowing\" or \"stopping\" before you do. Clear, simple calls prevent most group-ride touches.",
      },
      { type: "h2", text: "5. Come prepared" },
      {
        type: "list",
        items: [
          "Arrive with tyres pumped and brakes checked.",
          "Bring water, a snack, a spare tube and a pump.",
          "Tell the ride leader if it's your first group ride — we'll ride with you.",
        ],
      },
      {
        type: "tip",
        title: "Join us",
        text: "Shop rides leave from our Norzin Lam store most Saturdays at 7:00 am. Message us on WhatsApp to check this week's route and pace.",
      },
    ],
  },
  {
    slug: "choosing-the-right-bike-for-bhutan",
    title: "Choosing the right bike for Bhutan's roads",
    date: "2026-08-12",
    author: "Tashi, Bike Fitter",
    image: "1508789454646-bef72439f197",
    imageAlt: "A rider with a mountain bike looking out over green alpine valleys",
    excerpt:
      "Road, gravel, hardtail, full suspension or e-bike? Steep climbs and mixed surfaces change the answer. Here's how we help riders choose.",
    content: [
      {
        type: "p",
        text: "Bhutan's terrain is wonderful for cycling and tough on the wrong bike. Long climbs, quick weather changes and roads that switch from smooth tarmac to gravel mean the right choice depends on where — and how — you'll ride.",
      },
      { type: "h2", text: "Road bikes" },
      {
        type: "p",
        text: "Best for fast rides on paved roads and long climbs like Dochula. Look for wide-range gearing and disc brakes. Tyres of 28–32 mm add comfort and grip on rougher stretches.",
      },
      { type: "h2", text: "Gravel and touring bikes" },
      {
        type: "p",
        text: "Our most versatile recommendation. A gravel bike handles tarmac comfortably and keeps going when the road turns to dirt. Mounts for racks and bags make them ideal for multi-day trips between dzongkhags.",
      },
      { type: "h2", text: "Hardtail and full-suspension mountain bikes" },
      {
        type: "p",
        text: "If trails are your thing, a hardtail is light, simple and affordable to maintain. Choose full suspension for steep, rocky descents and more comfort on long days off-road.",
      },
      { type: "h2", text: "E-bikes" },
      {
        type: "p",
        text: "Pedal-assist e-bikes flatten Thimphu's hills and make commuting genuinely practical. Check battery range against your longest regular ride, and make sure there's local support for servicing.",
      },
      {
        type: "list",
        items: [
          "Mostly tarmac and fitness rides → road or endurance bike.",
          "Mixed roads, commuting and adventures → gravel or touring bike.",
          "Trails and forest paths → hardtail or full-suspension MTB.",
          "Daily hills and errands → e-bike.",
        ],
      },
      {
        type: "tip",
        title: "Get the size right first",
        text: "The right size matters more than the right brand. Every bike we sell includes a basic fit — saddle height, reach and bar position — so it's comfortable from the first ride.",
      },
    ],
  },
];


/** Newest first */
export const sortedPosts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

/** "September 26, 2026" */
export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Rough reading time at ~200 words a minute */
export function readingTime(post: BlogPost) {
  const words = post.content
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.type === "tip" ? `${b.title} ${b.text}` : b.text))
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
