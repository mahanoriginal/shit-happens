// SHIT HAPPENS ONLINE — FILL-IN-THE-BLANK DECK (85 Prompts + 204 Cards)
export const PACK_META = {
  core: { id: "core", name: "Core Chaos", emoji: "💩", desc: "Everyday disasters, cursed vacations & freak accidents" },
  biohazard: { id: "biohazard", name: "Body & Biohazard", emoji: "🤮", desc: "Gross-out nightmares, bathroom tragedies & medical horror" },
  romance: { id: "romance", name: "Love, Lust & Regret", emoji: "💔", desc: "Cursed hookups, brutal breakups & family trauma" },
  social: { id: "social", name: "Social Suicide", emoji: "🔥", desc: "Public humiliation, workplace meltdowns & viral shame" },
  modern: { id: "modern", name: "Modern Hellscape", emoji: "📱", desc: "Tech disasters, financial ruin, scams & travel nightmares" }
};

export const MASTER_PROMPTS = [
  {
    "pack": "core",
    "text": "You hate it when you go on holiday and end up _____.",
    "id": "p1"
  },
  {
    "pack": "core",
    "text": "Nothing ruins a relaxing weekend faster than _____.",
    "id": "p2"
  },
  {
    "pack": "core",
    "text": "The absolute worst way to start a Monday morning is _____.",
    "id": "p3"
  },
  {
    "pack": "core",
    "text": "You know your vacation is cursed when day one begins with _____.",
    "id": "p4"
  },
  {
    "pack": "core",
    "text": "I was having a great day until it got derailed by _____.",
    "id": "p5"
  },
  {
    "pack": "core",
    "text": "My therapist literally started crying when I told them about _____.",
    "id": "p6"
  },
  {
    "pack": "core",
    "text": "If God is real, explain why I had to experience _____.",
    "id": "p7"
  },
  {
    "pack": "core",
    "text": "I can survive a lot of things, just please not _____.",
    "id": "p8"
  },
  {
    "pack": "core",
    "text": "My toxic trait is thinking I could casually walk off _____.",
    "id": "p9"
  },
  {
    "pack": "core",
    "text": "You haven't truly hit rock bottom until you've survived _____.",
    "id": "p10"
  },
  {
    "pack": "core",
    "text": "The one thing I would pay $10,000 to never experience is _____.",
    "id": "p11"
  },
  {
    "pack": "core",
    "text": "On my tombstone, just carve: 'Died of pure embarrassment after _____.'",
    "id": "p12"
  },
  {
    "pack": "core",
    "text": "My villain origin story officially began with _____.",
    "id": "p13"
  },
  {
    "pack": "core",
    "text": "The universe really hates you when your birthday includes _____.",
    "id": "p14"
  },
  {
    "pack": "core",
    "text": "There is no amount of alcohol strong enough to erase _____.",
    "id": "p15"
  },
  {
    "pack": "core",
    "text": "I don't believe in karma, except when my worst enemy gets hit with _____.",
    "id": "p16"
  },
  {
    "pack": "core",
    "text": "If I had to relive one nightmare in hell forever, it would be _____.",
    "id": "p17"
  },
  {
    "pack": "core",
    "text": "You know it's time to move to a new country after _____.",
    "id": "p18"
  },
  {
    "pack": "core",
    "text": "The only thing worse than stepping on a Lego is _____.",
    "id": "p19"
  },
  {
    "pack": "core",
    "text": "I swore to my friends I'd never speak of _____ again.",
    "id": "p20"
  },
  {
    "pack": "core",
    "text": "My 3 AM overthinking playlist is just a loop of _____.",
    "id": "p21"
  },
  {
    "pack": "core",
    "text": "You hate it when you're finally feeling confident and then you're _____.",
    "id": "p22"
  },
  {
    "pack": "core",
    "text": "A truly cursed road trip always ends with _____.",
    "id": "p23"
  },
  {
    "pack": "core",
    "text": "The fastest way to ruin a family holiday is _____.",
    "id": "p24"
  },
  {
    "pack": "core",
    "text": "I wouldn't even wish _____ on my ex. Okay, maybe I would.",
    "id": "p25"
  },
  {
    "pack": "romance",
    "text": "Nothing kills the mood on a first date faster than _____.",
    "id": "p26"
  },
  {
    "pack": "romance",
    "text": "I immediately blocked them on everything after _____.",
    "id": "p27"
  },
  {
    "pack": "romance",
    "text": "The worst possible thing to happen on your wedding day is _____.",
    "id": "p28"
  },
  {
    "pack": "romance",
    "text": "Honestly, I could forgive cheating, just not _____.",
    "id": "p29"
  },
  {
    "pack": "romance",
    "text": "Our romantic weekend getaway turned into a horror movie with _____.",
    "id": "p30"
  },
  {
    "pack": "romance",
    "text": "Meeting your partner's parents went great right up until _____.",
    "id": "p31"
  },
  {
    "pack": "romance",
    "text": "My dating profile bio should just say: 'Still recovering from _____.'",
    "id": "p32"
  },
  {
    "pack": "romance",
    "text": "You know the hookup is officially over after _____.",
    "id": "p33"
  },
  {
    "pack": "romance",
    "text": "The fastest way to get left on read forever is _____.",
    "id": "p34"
  },
  {
    "pack": "romance",
    "text": "Valentine's Day was already depressing before _____.",
    "id": "p35"
  },
  {
    "pack": "romance",
    "text": "My ex's new partner has no idea they're signing up for _____.",
    "id": "p36"
  },
  {
    "pack": "romance",
    "text": "Nothing says 'we need to break up' quite like _____.",
    "id": "p37"
  },
  {
    "pack": "romance",
    "text": "You hate it when you're trying to be sexy and end up _____.",
    "id": "p38"
  },
  {
    "pack": "romance",
    "text": "The honeymoon was non-refundable, which made _____ even worse.",
    "id": "p39"
  },
  {
    "pack": "romance",
    "text": "I knew my soulmate wasn't real the moment I experienced _____.",
    "id": "p40"
  },
  {
    "pack": "social",
    "text": "I had to quit my job and change my name after _____.",
    "id": "p41"
  },
  {
    "pack": "social",
    "text": "Nothing makes a dead-silent room stare at you like _____.",
    "id": "p42"
  },
  {
    "pack": "social",
    "text": "My friends will bring up _____ at my funeral, guaranteed.",
    "id": "p43"
  },
  {
    "pack": "social",
    "text": "The worst thing to happen in front of your crush is _____.",
    "id": "p44"
  },
  {
    "pack": "social",
    "text": "HR scheduled an 'urgent meeting' with me right after _____.",
    "id": "p45"
  },
  {
    "pack": "social",
    "text": "You hate it when you're trying to act cool at a party and end up _____.",
    "id": "p46"
  },
  {
    "pack": "social",
    "text": "My entire reputation in this town died the day of _____.",
    "id": "p47"
  },
  {
    "pack": "social",
    "text": "The office holiday party got permanently banned because of _____.",
    "id": "p48"
  },
  {
    "pack": "social",
    "text": "If my high school bullies saw me _____, they'd never stop laughing.",
    "id": "p49"
  },
  {
    "pack": "social",
    "text": "The worst way to go viral on TikTok is _____.",
    "id": "p50"
  },
  {
    "pack": "social",
    "text": "I genuinely considered faking my own death right after _____.",
    "id": "p51"
  },
  {
    "pack": "social",
    "text": "You know the group chat is roasting you behind your back after _____.",
    "id": "p52"
  },
  {
    "pack": "social",
    "text": "Nothing ruins a job interview faster than _____.",
    "id": "p53"
  },
  {
    "pack": "social",
    "text": "My parents still haven't looked me in the eye since _____.",
    "id": "p54"
  },
  {
    "pack": "social",
    "text": "Graduation was supposed to be my proudest day until _____.",
    "id": "p55"
  },
  {
    "pack": "biohazard",
    "text": "The ER nurses were trying so hard not to laugh when I came in after _____.",
    "id": "p56"
  },
  {
    "pack": "biohazard",
    "text": "No amount of hot showers will ever make me feel clean after _____.",
    "id": "p57"
  },
  {
    "pack": "biohazard",
    "text": "My body officially betrayed me with _____.",
    "id": "p58"
  },
  {
    "pack": "biohazard",
    "text": "The worst possible thing to experience in a public restroom is _____.",
    "id": "p59"
  },
  {
    "pack": "biohazard",
    "text": "You hate it when you're stuck in traffic with no exit and start _____.",
    "id": "p60"
  },
  {
    "pack": "biohazard",
    "text": "WebMD told me I had 48 hours to live after _____.",
    "id": "p61"
  },
  {
    "pack": "biohazard",
    "text": "I lost all dignity as a human being during _____.",
    "id": "p62"
  },
  {
    "pack": "biohazard",
    "text": "Never trust a sketchy 2 AM meal unless you enjoy _____.",
    "id": "p63"
  },
  {
    "pack": "biohazard",
    "text": "My doctor just sighed, closed my chart, and asked how I survived _____.",
    "id": "p64"
  },
  {
    "pack": "biohazard",
    "text": "The physical pain fades, but the trauma of _____ stays forever.",
    "id": "p65"
  },
  {
    "pack": "modern",
    "text": "I threw my phone into the ocean immediately after _____.",
    "id": "p66"
  },
  {
    "pack": "modern",
    "text": "My bank account will never financially recover from _____.",
    "id": "p67"
  },
  {
    "pack": "modern",
    "text": "You hate it when you're already broke and then you're hit with _____.",
    "id": "p68"
  },
  {
    "pack": "modern",
    "text": "Technology was a mistake, and the proof is _____.",
    "id": "p69"
  },
  {
    "pack": "modern",
    "text": "Nothing ruins a 9-hour flight faster than _____.",
    "id": "p70"
  },
  {
    "pack": "modern",
    "text": "I deleted all my social media and moved to the woods after _____.",
    "id": "p71"
  },
  {
    "pack": "modern",
    "text": "If someone recorded me _____, I'd pay whatever ransom they asked.",
    "id": "p72"
  },
  {
    "pack": "modern",
    "text": "The worst part about being an adult is casually dealing with _____.",
    "id": "p73"
  },
  {
    "pack": "modern",
    "text": "My landlord didn't even care when I explained I was _____.",
    "id": "p74"
  },
  {
    "pack": "modern",
    "text": "Nothing humbles you faster in 2026 than _____.",
    "id": "p75"
  },
  {
    "pack": "core",
    "text": "If my life were a comedy special, the finale would be _____.",
    "id": "p76"
  },
  {
    "pack": "core",
    "text": "You hate it when you're having the best dream of your life and wake up to _____.",
    "id": "p77"
  },
  {
    "pack": "core",
    "text": "The quickest way to make a grown man cry is _____.",
    "id": "p78"
  },
  {
    "pack": "core",
    "text": "If aliens judged humanity solely on _____, they'd vaporize Earth.",
    "id": "p79"
  },
  {
    "pack": "core",
    "text": "My luck is so bad that if I won the lottery, it would come with _____.",
    "id": "p80"
  },
  {
    "pack": "social",
    "text": "The one story I will NEVER tell my kids is _____.",
    "id": "p81"
  },
  {
    "pack": "romance",
    "text": "I knew I was doomed to die alone right after _____.",
    "id": "p82"
  },
  {
    "pack": "modern",
    "text": "Customer support basically told me 'good luck' after _____.",
    "id": "p83"
  },
  {
    "pack": "biohazard",
    "text": "You haven't known true panic until you're _____.",
    "id": "p84"
  },
  {
    "pack": "core",
    "text": "Even my guardian angel clocked out early when they saw _____.",
    "id": "p85"
  }
];

export const MASTER_RESPONSES = [
  {
    "pack": "core",
    "emoji": "🧦",
    "text": "stepping in a mysterious wet spot on the kitchen floor while wearing fresh socks",
    "id": "r1"
  },
  {
    "pack": "core",
    "emoji": "🌯",
    "text": "having the bottom of your loaded burrito blow out straight onto your lap",
    "id": "r2"
  },
  {
    "pack": "core",
    "emoji": "🦟",
    "text": "hearing a single mosquito buzz directly in your ear the second you turn off the lights",
    "id": "r3"
  },
  {
    "pack": "core",
    "emoji": "☕",
    "text": "taking a huge gulp of what you thought was iced coffee, only to taste lukewarm dishwater",
    "id": "r4"
  },
  {
    "pack": "core",
    "emoji": "🔑",
    "text": "locking your keys inside your apartment while stepping out in just boxers for Uber Eats",
    "id": "r5"
  },
  {
    "pack": "core",
    "emoji": "🐦",
    "text": "getting sniped directly on the forehead by a pigeon five minutes before a first date",
    "id": "r6"
  },
  {
    "pack": "core",
    "emoji": "✂️",
    "text": "paying $50 for a haircut that makes you look like a medieval peasant and still tipping 20%",
    "id": "r7"
  },
  {
    "pack": "core",
    "emoji": "🌧️",
    "text": "getting baptized head-to-toe in brown gutter soup by a speeding city bus",
    "id": "r8"
  },
  {
    "pack": "core",
    "emoji": "🐝",
    "text": "getting stung by a wasp directly on your tongue because it crawled into your soda can",
    "id": "r9"
  },
  {
    "pack": "core",
    "emoji": "👖",
    "text": "splitting your pants straight down the ass seam on your first squat while going commando",
    "id": "r10"
  },
  {
    "pack": "core",
    "emoji": "📦",
    "text": "watching porch pirates steal your $400 package in 4K while flipping off your doorbell cam",
    "id": "r11"
  },
  {
    "pack": "core",
    "emoji": "🚗",
    "text": "finding your car towed to an impound lot that's closed until Monday and charges $380 cash",
    "id": "r12"
  },
  {
    "pack": "core",
    "emoji": "💳",
    "text": "having your card declined loudly after insisting on ordering the most expensive bottle of wine",
    "id": "r13"
  },
  {
    "pack": "core",
    "emoji": "✈️",
    "text": "missing your international flight by 4 minutes because TSA swabbed your bag for bomb residue",
    "id": "r14"
  },
  {
    "pack": "core",
    "emoji": "🐶",
    "text": "watching your dog proudly chew through your passport the night before a $3,000 trip",
    "id": "r15"
  },
  {
    "pack": "core",
    "emoji": "🛏️",
    "text": "discovering a full-blown bedbug infestation two weeks after moving in",
    "id": "r16"
  },
  {
    "pack": "core",
    "emoji": "🚘",
    "text": "totaling your car into a brand-new Porsche three days after your insurance lapsed",
    "id": "r17"
  },
  {
    "pack": "core",
    "emoji": "🦷",
    "text": "having the anesthetic wear off halfway through a root canal while the dentist says 'just pressure!'",
    "id": "r18"
  },
  {
    "pack": "core",
    "emoji": "🧳",
    "text": "landing in Iceland in flip-flops after the airline loses your luggage and hands you a $25 voucher",
    "id": "r19"
  },
  {
    "pack": "core",
    "emoji": "🌊",
    "text": "returning from vacation to find a burst pipe turned your apartment into an indoor waterfall",
    "id": "r20"
  },
  {
    "pack": "core",
    "emoji": "💰",
    "text": "getting audited by the IRS for 5 years and informed that 'just vibes' isn't a business deduction",
    "id": "r21"
  },
  {
    "pack": "core",
    "emoji": "🚔",
    "text": "getting arrested at a foreign airport because your friend 'forgot' a bag of weed in your suitcase",
    "id": "r22"
  },
  {
    "pack": "core",
    "emoji": "🛴",
    "text": "eating shit off an electric scooter at 20 mph and knocking out four permanent teeth on the curb",
    "id": "r23"
  },
  {
    "pack": "core",
    "emoji": "🏠",
    "text": "getting a 14-day eviction notice during peak rent season while the landlord keeps your deposit",
    "id": "r24"
  },
  {
    "pack": "core",
    "emoji": "🦈",
    "text": "getting dragged half a mile out by a brutal riptide right as the lifeguards pack up",
    "id": "r25"
  },
  {
    "pack": "core",
    "emoji": "🔥",
    "text": "watching your car spontaneously burst into flames on the interstate during rush hour",
    "id": "r26"
  },
  {
    "pack": "core",
    "emoji": "⚡",
    "text": "getting struck by lightning in a light drizzle and surviving with zero eyebrows",
    "id": "r27"
  },
  {
    "pack": "core",
    "emoji": "🏚️",
    "text": "escaping a house fire in your underwear with literally nothing but your phone at 12%",
    "id": "r28"
  },
  {
    "pack": "core",
    "emoji": "🚢",
    "text": "getting trapped for four days on a cruise ship during a norovirus outbreak with no plumbing",
    "id": "r29"
  },
  {
    "pack": "core",
    "emoji": "🐻",
    "text": "waking up in your camping tent to hear a massive grizzly bear sniffing six inches from your face",
    "id": "r30"
  },
  {
    "pack": "core",
    "emoji": "🌪️",
    "text": "having a tornado rip the roof off your house and drop your couch three counties away",
    "id": "r31"
  },
  {
    "pack": "core",
    "emoji": "🏔️",
    "text": "getting lost off-trail with a broken ankle, zero cell service, and temperatures dropping below freezing",
    "id": "r32"
  },
  {
    "pack": "core",
    "emoji": "🤿",
    "text": "surfacing from a scuba dive just in time to watch your boat shrink into a tiny white dot",
    "id": "r33"
  },
  {
    "pack": "core",
    "emoji": "🐊",
    "text": "getting dragged underwater by an alligator while reaching for a $3 golf ball",
    "id": "r34"
  },
  {
    "pack": "core",
    "emoji": "🍕",
    "text": "opening your pizza box to discover the delivery guy carried it vertically like a briefcase",
    "id": "r35"
  },
  {
    "pack": "core",
    "emoji": "🥛",
    "text": "trying to carry all 14 grocery bags in one trip and detonating a gallon of milk on your shoes",
    "id": "r36"
  },
  {
    "pack": "core",
    "emoji": "🔋",
    "text": "having your car battery die in a sketchy parking lot at midnight while your jumper cables are at home",
    "id": "r37"
  },
  {
    "pack": "core",
    "emoji": "🐝",
    "text": "stepping directly onto a hidden yellowjacket nest while mowing the lawn in shorts",
    "id": "r38"
  },
  {
    "pack": "core",
    "emoji": "🌮",
    "text": "swallowing a sharp tortilla chip sideways and feeling it carve a canyon down your esophagus",
    "id": "r39"
  },
  {
    "pack": "core",
    "emoji": "🚿",
    "text": "having your hot water heater explode in dead winter with the plumber booked until next Thursday",
    "id": "r40"
  },
  {
    "pack": "core",
    "emoji": "✈️",
    "text": "getting put on the 'Do Not Fly' list by mistake because you share a name with a terrorist",
    "id": "r41"
  },
  {
    "pack": "core",
    "emoji": "🏔️",
    "text": "getting buried under 4 feet of packed snow in an avalanche and spitting to figure out which way is up",
    "id": "r42"
  },
  {
    "pack": "core",
    "emoji": "🛑",
    "text": "having your brakes completely fail while driving down a steep mountain pass with no guardrails",
    "id": "r43"
  },
  {
    "pack": "core",
    "emoji": "💩",
    "text": "watching your gaming PC float past the couch as your basement floods with raw sewage",
    "id": "r44"
  },
  {
    "pack": "core",
    "emoji": "🔌",
    "text": "getting blown six feet across the garage by a faulty 240-volt wire",
    "id": "r45"
  },
  {
    "pack": "core",
    "emoji": "☄️",
    "text": "getting an email asking to cover Thursday's shift right after NASA announces a planet-killing asteroid",
    "id": "r46"
  },
  {
    "pack": "core",
    "emoji": "⛓️",
    "text": "getting locked in a corrupt foreign prison while your embassy mails you a polite pamphlet",
    "id": "r47"
  },
  {
    "pack": "core",
    "emoji": "🔪",
    "text": "waking up at 3 AM to an armed home invader standing at the foot of your bed",
    "id": "r48"
  },
  {
    "pack": "core",
    "emoji": "🚀",
    "text": "having your tether snap during a spacewalk and drifting helplessly into the void",
    "id": "r49"
  },
  {
    "pack": "core",
    "emoji": "🕳️",
    "text": "waking up buried alive in a wooden coffin with a glowstick and a phone at 4% with no signal",
    "id": "r50"
  },
  {
    "pack": "biohazard",
    "emoji": "🌶️",
    "text": "rubbing your eyes aggressively right after chopping jalapeños",
    "id": "r51"
  },
  {
    "pack": "biohazard",
    "emoji": "🧻",
    "text": "sitting down for a massive dump and realizing there's only one square of toilet paper left",
    "id": "r52"
  },
  {
    "pack": "biohazard",
    "emoji": "🚽",
    "text": "getting hit with icy Poseidon's Kiss in a sketchy gas station bathroom",
    "id": "r53"
  },
  {
    "pack": "biohazard",
    "emoji": "🦷",
    "text": "biting the inside of your cheek full-force, then biting the exact same swollen spot two minutes later",
    "id": "r54"
  },
  {
    "pack": "biohazard",
    "emoji": "🤮",
    "text": "opening a forgotten Tupperware from the back of the fridge and inhaling a biological weapon",
    "id": "r55"
  },
  {
    "pack": "biohazard",
    "emoji": "💩",
    "text": "clogging the toilet at your crush's house with no plunger in sight and the water rising",
    "id": "r56"
  },
  {
    "pack": "biohazard",
    "emoji": "🤢",
    "text": "losing the gamble on 2 AM gas station sushi halfway through bumper-to-bumper highway traffic",
    "id": "r57"
  },
  {
    "pack": "biohazard",
    "emoji": "🚕",
    "text": "throwing up in an Uber five minutes from home and getting slapped with a $250 cleaning fee",
    "id": "r58"
  },
  {
    "pack": "biohazard",
    "emoji": "💨",
    "text": "ripping a wet shart during a dead-silent job interview with 25 minutes left on the clock",
    "id": "r59"
  },
  {
    "pack": "biohazard",
    "emoji": "🦷",
    "text": "snapping your front tooth in half on a rogue olive pit right before wedding photos",
    "id": "r60"
  },
  {
    "pack": "biohazard",
    "emoji": "🪳",
    "text": "taking a crunchy bite of cereal in the dark and realizing half a cockroach is on your spoon",
    "id": "r61"
  },
  {
    "pack": "biohazard",
    "emoji": "🔥",
    "text": "waxing your own downstairs area at home and getting the hardened wax permanently glued shut",
    "id": "r62"
  },
  {
    "pack": "biohazard",
    "emoji": "🚽",
    "text": "having explosive diarrhea and projectile vomiting at the exact same time in a tiny bathroom",
    "id": "r63"
  },
  {
    "pack": "biohazard",
    "emoji": "🪡",
    "text": "waking up in Cancun with 'No Regerts' tattooed across your chest in Comic Sans",
    "id": "r64"
  },
  {
    "pack": "biohazard",
    "emoji": "🪲",
    "text": "waking up with a live beetle scratching directly against your eardrum like a tiny chainsaw",
    "id": "r65"
  },
  {
    "pack": "biohazard",
    "emoji": "🏥",
    "text": "passing a kidney stone that feels like birthing a jagged medieval mace through your urethra",
    "id": "r66"
  },
  {
    "pack": "biohazard",
    "emoji": "🦠",
    "text": "contracting a stubborn STI from the one boring hookup where you didn't even finish",
    "id": "r67"
  },
  {
    "pack": "biohazard",
    "emoji": "🛗",
    "text": "getting trapped in a broken elevator with six strangers ten minutes after eating sketchy chili",
    "id": "r68"
  },
  {
    "pack": "biohazard",
    "emoji": "🩹",
    "text": "catching your most sensitive bits in a metal pants zipper at full speed",
    "id": "r69"
  },
  {
    "pack": "biohazard",
    "emoji": "🐕",
    "text": "getting bitten straight in the ass by a stray dog and needing a full series of rabies shots",
    "id": "r70"
  },
  {
    "pack": "biohazard",
    "emoji": "🦴",
    "text": "snapping your collarbone doing a drunk backflip while literally nobody was looking",
    "id": "r71"
  },
  {
    "pack": "biohazard",
    "emoji": "🐍",
    "text": "sitting on the toilet in the dark and getting bitten on the cheek by a pipe snake",
    "id": "r72"
  },
  {
    "pack": "biohazard",
    "emoji": "🧪",
    "text": "waking up mid-surgery completely paralyzed—feeling everything while the surgeon hums Taylor Swift",
    "id": "r73"
  },
  {
    "pack": "biohazard",
    "emoji": "🍳",
    "text": "spilling a pot of boiling bacon oil directly across your thighs while cooking shirtless",
    "id": "r74"
  },
  {
    "pack": "biohazard",
    "emoji": "👁️",
    "text": "grabbing superglue instead of eye drops at 3 AM and gluing your eyelid shut",
    "id": "r75"
  },
  {
    "pack": "biohazard",
    "emoji": "🪱",
    "text": "finding out your stomach cramps are caused by a 6-foot tapeworm you picked up on vacation",
    "id": "r76"
  },
  {
    "pack": "biohazard",
    "emoji": "🦴",
    "text": "snapping your penis in half during overly enthusiastic reverse cowgirl with an audible pop",
    "id": "r77"
  },
  {
    "pack": "biohazard",
    "emoji": "🥩",
    "text": "getting bitten by a tick and becoming permanently allergic to both red meat AND alcohol",
    "id": "r78"
  },
  {
    "pack": "biohazard",
    "emoji": "🦷",
    "text": "waking up from sedation to hear the dentist say 'oops, my chart was upside down' after pulling 3 healthy teeth",
    "id": "r79"
  },
  {
    "pack": "biohazard",
    "emoji": "✂️",
    "text": "slicing off the tip of your dominant thumb with a mandoline slicer like a forbidden garnish",
    "id": "r80"
  },
  {
    "pack": "biohazard",
    "emoji": "🧪",
    "text": "getting a flesh-eating bacterial infection from a tiny paper cut at the beach",
    "id": "r81"
  },
  {
    "pack": "biohazard",
    "emoji": "🦴",
    "text": "shattering both ankles jumping off a balcony to escape a fire that turned out to be burnt toast",
    "id": "r82"
  },
  {
    "pack": "biohazard",
    "emoji": "💉",
    "text": "enduring 4 months of brutal chemotherapy before the hospital realizes they mixed up your lab results",
    "id": "r83"
  },
  {
    "pack": "biohazard",
    "emoji": "🤧",
    "text": "sneezing so violently at 70 mph that you accidentally steer into the highway rumble strip",
    "id": "r84"
  },
  {
    "pack": "biohazard",
    "emoji": "🦟",
    "text": "getting a mosquito bite right on the dead center of the bottom of your foot",
    "id": "r85"
  },
  {
    "pack": "biohazard",
    "emoji": "🍺",
    "text": "taking a giant swig from the wrong beer can at a party—the one filled with soggy cigarette butts",
    "id": "r86"
  },
  {
    "pack": "biohazard",
    "emoji": "🧘",
    "text": "ripping a loud fart during dead-silent hot yoga while the instructor says 'release what no longer serves you'",
    "id": "r87"
  },
  {
    "pack": "biohazard",
    "emoji": "🧻",
    "text": "wiping until the toilet paper is red, still not clean, and realizing you're out of wipes",
    "id": "r88"
  },
  {
    "pack": "biohazard",
    "emoji": "🦪",
    "text": "getting raw-oyster food poisoning the night before a 12-hour road trip in a packed sedan",
    "id": "r89"
  },
  {
    "pack": "biohazard",
    "emoji": "🐜",
    "text": "falling asleep on a park bench and waking up with 200 furious fire ants inside your underwear",
    "id": "r90"
  },
  {
    "pack": "biohazard",
    "emoji": "🏍️",
    "text": "throwing up inside your own full-face motorcycle helmet while doing 65 mph",
    "id": "r91"
  },
  {
    "pack": "biohazard",
    "emoji": "🔥",
    "text": "accidentally grabbing Bengay muscle rub instead of lube in the dark",
    "id": "r92"
  },
  {
    "pack": "biohazard",
    "emoji": "🏥",
    "text": "getting a testicular torsion at 2 AM and racing the 6-hour necrosis clock to the ER",
    "id": "r93"
  },
  {
    "pack": "biohazard",
    "emoji": "🦂",
    "text": "putting on your hiking boot without shaking it out and getting stung three times by a scorpion",
    "id": "r94"
  },
  {
    "pack": "biohazard",
    "emoji": "🕷️",
    "text": "getting bitten by a brown recluse and watching a quarter-sized hole slowly rot open on your arm",
    "id": "r95"
  },
  {
    "pack": "biohazard",
    "emoji": "🦵",
    "text": "dislocating your kneecap so badly it slides completely around to the side of your leg",
    "id": "r96"
  },
  {
    "pack": "biohazard",
    "emoji": "🧊",
    "text": "waking up in a shady motel bathtub full of ice with fresh stitches across your lower back",
    "id": "r97"
  },
  {
    "pack": "biohazard",
    "emoji": "🩺",
    "text": "finding out a surgeon left a sponge inside your stomach for 8 months—and bills you to remove it",
    "id": "r98"
  },
  {
    "pack": "biohazard",
    "emoji": "👂",
    "text": "developing permanent 90-decibel roaring tinnitus after a faulty speaker blows right next to your head",
    "id": "r99"
  },
  {
    "pack": "biohazard",
    "emoji": "🪼",
    "text": "getting stung across your entire chest by a box jellyfish while swimming alone at dusk",
    "id": "r100"
  },
  {
    "pack": "romance",
    "emoji": "💬",
    "text": "accidentally liking your ex's new partner's bikini photo from 187 weeks ago at 2:14 AM",
    "id": "r101"
  },
  {
    "pack": "romance",
    "emoji": "👻",
    "text": "getting ghosted right after bragging to all your friends that 'this one is different'",
    "id": "r102"
  },
  {
    "pack": "romance",
    "emoji": "😬",
    "text": "going in for a passionate kiss and clashing teeth so violently you both check for blood",
    "id": "r103"
  },
  {
    "pack": "romance",
    "emoji": "🛏️",
    "text": "catching a violent calf cramp mid-hookup and screaming like a wounded elk",
    "id": "r104"
  },
  {
    "pack": "romance",
    "emoji": "🗣️",
    "text": "accidentally moaning your ex's name during sex in dead silence",
    "id": "r105"
  },
  {
    "pack": "romance",
    "emoji": "👀",
    "text": "matching with your cousin on Tinder and seeing 'It's a Match!' pop up",
    "id": "r106"
  },
  {
    "pack": "romance",
    "emoji": "💔",
    "text": "getting dumped via a 12-second voice note while you're sitting on the toilet",
    "id": "r107"
  },
  {
    "pack": "romance",
    "emoji": "🚪",
    "text": "having your partner's parents walk in unannounced while you're tied up in full bondage gear",
    "id": "r108"
  },
  {
    "pack": "romance",
    "emoji": "🕵️",
    "text": "finding your mom's OnlyFans in your Recommended tab—and seeing your best friend is a VIP subscriber",
    "id": "r109"
  },
  {
    "pack": "romance",
    "emoji": "🛌",
    "text": "waking up after a one-night stand to find they stole your sneakers, your Xbox, and your leftover pizza",
    "id": "r110"
  },
  {
    "pack": "romance",
    "emoji": "📱",
    "text": "discovering your 'exclusive' partner has a whole second relationship two zip codes away",
    "id": "r111"
  },
  {
    "pack": "romance",
    "emoji": "👯",
    "text": "walking in on your partner banging your best friend on the couch you just finished paying off",
    "id": "r112"
  },
  {
    "pack": "romance",
    "emoji": "🤰",
    "text": "getting a positive pregnancy test text from a Vegas one-night stand whose last name you don't know",
    "id": "r113"
  },
  {
    "pack": "romance",
    "emoji": "💒",
    "text": "getting left at the altar in front of 180 guests after you already paid for the open bar",
    "id": "r114"
  },
  {
    "pack": "romance",
    "emoji": "🧬",
    "text": "taking a fun holiday 23andMe test and discovering your 'dad' is actually your uncle",
    "id": "r115"
  },
  {
    "pack": "romance",
    "emoji": "💍",
    "text": "finding out three years into marriage that your spouse has $140,000 in secret gambling debt in your name",
    "id": "r116"
  },
  {
    "pack": "romance",
    "emoji": "💔",
    "text": "finding out your partner of 5 years only stayed for free rent while secretly funding their ex",
    "id": "r117"
  },
  {
    "pack": "romance",
    "emoji": "👶",
    "text": "raising a kid for six years before a routine medical test casually reveals you're not the biological parent",
    "id": "r118"
  },
  {
    "pack": "romance",
    "emoji": "🔪",
    "text": "having your psycho ex key slurs into your car, slash all four tires, and mail glitter bombs to your boss",
    "id": "r119"
  },
  {
    "pack": "romance",
    "emoji": "💔",
    "text": "catching your spouse of 10 years having a full-blown affair with your own sibling",
    "id": "r120"
  },
  {
    "pack": "romance",
    "emoji": "🏥",
    "text": "getting dumped the same week you get diagnosed with a chronic illness because they 'lack bandwidth'",
    "id": "r121"
  },
  {
    "pack": "romance",
    "emoji": "🕵️",
    "text": "discovering after 8 years together that your spouse is a wanted fugitive when the FBI kicks down your door",
    "id": "r122"
  },
  {
    "pack": "romance",
    "emoji": "📱",
    "text": "typing a 4-paragraph heartfelt confession only to get hit with 'haha damn that's crazy'",
    "id": "r123"
  },
  {
    "pack": "romance",
    "emoji": "👃",
    "text": "going down on someone and immediately realizing they haven't showered since Tuesday",
    "id": "r124"
  },
  {
    "pack": "romance",
    "emoji": "⏱️",
    "text": "finishing in 11 seconds flat after hyping up your stamina all week",
    "id": "r125"
  },
  {
    "pack": "romance",
    "emoji": "📸",
    "text": "realizing your date is 12 years older than their filtered photos right as they order two lobster tails",
    "id": "r126"
  },
  {
    "pack": "romance",
    "emoji": "🚪",
    "text": "hearing your parents going at it loudly through thin drywall while home for the holidays",
    "id": "r127"
  },
  {
    "pack": "romance",
    "emoji": "💨",
    "text": "accidentally ripping a loud fart directly into your partner's face at point-blank range during 69",
    "id": "r128"
  },
  {
    "pack": "romance",
    "emoji": "⚾",
    "text": "discovering your 'new' partner is still legally married when their spouse pulls up with a baseball bat",
    "id": "r129"
  },
  {
    "pack": "romance",
    "emoji": "📁",
    "text": "finding a hidden folder on your partner's laptop containing candid photos of your best friend",
    "id": "r130"
  },
  {
    "pack": "romance",
    "emoji": "🎓",
    "text": "paying for your partner's college tuition only for them to dump you at graduation to 'find themselves'",
    "id": "r131"
  },
  {
    "pack": "romance",
    "emoji": "🧼",
    "text": "discovering on your wedding night that your spouse doesn't believe in bathing more than once a week",
    "id": "r132"
  },
  {
    "pack": "romance",
    "emoji": "🎙️",
    "text": "finding out your partner secretly recorded your worst arguments and played them for their whole family",
    "id": "r133"
  },
  {
    "pack": "romance",
    "emoji": "🎣",
    "text": "discovering your 2-year long-distance soulmate is a 54-year-old catfish who conned you out of $22,000",
    "id": "r134"
  },
  {
    "pack": "social",
    "emoji": "👋",
    "text": "enthusiastically waving back at someone who was waving at the person behind you",
    "id": "r135"
  },
  {
    "pack": "social",
    "emoji": "🍽️",
    "text": "saying 'you too' when the waiter tells you to enjoy your meal and replaying it for 10 years",
    "id": "r136"
  },
  {
    "pack": "social",
    "emoji": "🎤",
    "text": "having your voice crack like a 13-year-old while trying to sound intimidating in an argument",
    "id": "r137"
  },
  {
    "pack": "social",
    "emoji": "👖",
    "text": "realizing at 4:45 PM that your fly has been wide open since 9 AM and nobody told you",
    "id": "r138"
  },
  {
    "pack": "social",
    "emoji": "💨",
    "text": "trying to sneak a silent fart on a wooden chair and ripping an echoing bass cannon instead",
    "id": "r139"
  },
  {
    "pack": "social",
    "emoji": "🎧",
    "text": "belting out a guilty-pleasure pop song with headphones on while three coworkers secretly film you",
    "id": "r140"
  },
  {
    "pack": "social",
    "emoji": "📸",
    "text": "screenshotting a spicy chat to roast someone and accidentally sending the screenshot right back to them",
    "id": "r141"
  },
  {
    "pack": "social",
    "emoji": "🎂",
    "text": "asking a woman when her baby is due only for her to stare dead-eyed and say 'I'm not pregnant'",
    "id": "r142"
  },
  {
    "pack": "social",
    "emoji": "💼",
    "text": "replying-all to a 200-person company thread with 'lmao who even reads this corporate bullshit'",
    "id": "r143"
  },
  {
    "pack": "social",
    "emoji": "🥃",
    "text": "getting blackout drunk at the office party and telling HR what you *really* think about everyone",
    "id": "r144"
  },
  {
    "pack": "social",
    "emoji": "🎙️",
    "text": "loudly roasting your boss's haircut on a 60-person Zoom call before realizing your mic is hot",
    "id": "r145"
  },
  {
    "pack": "social",
    "emoji": "🎓",
    "text": "tripping face-first across the stage at your own graduation on a livestream that hits 4 million views",
    "id": "r146"
  },
  {
    "pack": "social",
    "emoji": "😭",
    "text": "becoming an international meme after a stranger films you ugly-crying on the subway",
    "id": "r147"
  },
  {
    "pack": "social",
    "emoji": "💍",
    "text": "proposing on the stadium Jumbotron and getting hit with a horrified 'NO' in front of 40,000 fans",
    "id": "r148"
  },
  {
    "pack": "social",
    "emoji": "👮",
    "text": "getting arrested for public urination and having your mugshot posted on the local police Facebook",
    "id": "r149"
  },
  {
    "pack": "social",
    "emoji": "📹",
    "text": "having your leaked sex tape emailed to your entire workplace by a psycho ex",
    "id": "r150"
  },
  {
    "pack": "social",
    "emoji": "🔥",
    "text": "setting your in-laws' kitchen on fire while trying to impress them with flambé",
    "id": "r151"
  },
  {
    "pack": "social",
    "emoji": "⚖️",
    "text": "getting sued for defamation over a petty 1-star Yelp review you wrote while hangry",
    "id": "r152"
  },
  {
    "pack": "social",
    "emoji": "📰",
    "text": "sharing an identical name with a newly arrested serial scammer so Google shows their mugshot for you",
    "id": "r153"
  },
  {
    "pack": "social",
    "emoji": "🎭",
    "text": "accidentally livestreaming yourself talking vicious shit about your entire friend group for 12 minutes",
    "id": "r154"
  },
  {
    "pack": "social",
    "emoji": "🏫",
    "text": "getting expelled one semester before graduation because your group partner plagiarized the whole paper",
    "id": "r155"
  },
  {
    "pack": "social",
    "emoji": "🚔",
    "text": "getting falsely marched out of work in handcuffs in front of the entire office",
    "id": "r156"
  },
  {
    "pack": "social",
    "emoji": "📺",
    "text": "getting caught on a 'To Catch a Cheater' YouTube prank show that hits 18 million views",
    "id": "r157"
  },
  {
    "pack": "social",
    "emoji": "🐶",
    "text": "losing custody of your dog in a breakup to an ex who didn't even like the dog",
    "id": "r158"
  },
  {
    "pack": "social",
    "emoji": "🤝",
    "text": "awkwardly grabbing someone's fist during a handshake-fistbump collision, then switching at the same time",
    "id": "r159"
  },
  {
    "pack": "social",
    "emoji": "🚪",
    "text": "walking face-first into a spotless glass door in front of a crowded café",
    "id": "r160"
  },
  {
    "pack": "social",
    "emoji": "😬",
    "text": "telling a great joke nobody hears, then watching the loud guy repeat it and get a standing ovation",
    "id": "r161"
  },
  {
    "pack": "social",
    "emoji": "🍷",
    "text": "spilling a full glass of dark red wine straight onto the bride's white dress before the ceremony",
    "id": "r162"
  },
  {
    "pack": "social",
    "emoji": "🎤",
    "text": "getting mercilessly roasted by a stand-up comedian who nails your exact real-life insecurities",
    "id": "r163"
  },
  {
    "pack": "social",
    "emoji": "🏫",
    "text": "forgetting you had a final exam until your classmate texts 'bro that test was brutal, how'd you do?'",
    "id": "r164"
  },
  {
    "pack": "social",
    "emoji": "💼",
    "text": "calling your boss 'Mom' in front of the whole department, then trying to fix it by calling her 'Daddy'",
    "id": "r165"
  },
  {
    "pack": "social",
    "emoji": "💍",
    "text": "dropping the $8,000 wedding ring straight through the cracks of a pier as the Best Man",
    "id": "r166"
  },
  {
    "pack": "social",
    "emoji": "🎥",
    "text": "discovering a hidden dorm camera has been livestreaming you picking your nose to a dedicated subreddit",
    "id": "r167"
  },
  {
    "pack": "social",
    "emoji": "🚔",
    "text": "getting SWATted during a casual gaming stream and pinned face-down on your lawn in your underwear",
    "id": "r168"
  },
  {
    "pack": "social",
    "emoji": "🕵️",
    "text": "finding out your beloved spouse of 15 years is a serial killer when cops dig up your backyard",
    "id": "r169"
  },
  {
    "pack": "modern",
    "emoji": "🔌",
    "text": "plugging your phone in all night only to wake up at 3% because the wall switch was off",
    "id": "r170"
  },
  {
    "pack": "modern",
    "emoji": "🎧",
    "text": "having your earbuds die the exact second you walk into the gym",
    "id": "r171"
  },
  {
    "pack": "modern",
    "emoji": "📶",
    "text": "watching Wi-Fi drop at 98% of a 3-hour download with zero resume support",
    "id": "r172"
  },
  {
    "pack": "modern",
    "emoji": "📱",
    "text": "dropping your phone square onto the bridge of your nose while scrolling in bed",
    "id": "r173"
  },
  {
    "pack": "modern",
    "emoji": "💻",
    "text": "watching Windows force a mandatory update 2 minutes before your live presentation",
    "id": "r174"
  },
  {
    "pack": "modern",
    "emoji": "💸",
    "text": "forgetting to cancel a 'free trial' that quietly charges you $149.99 for an annual plan",
    "id": "r175"
  },
  {
    "pack": "modern",
    "emoji": "✈️",
    "text": "getting the middle seat on a 9-hour flight between a sweaty snorer and a guy clipping his toenails",
    "id": "r176"
  },
  {
    "pack": "modern",
    "emoji": "🔊",
    "text": "opening Pornhub in the bathroom while your phone is still connected to the living room Bluetooth speaker",
    "id": "r177"
  },
  {
    "pack": "modern",
    "emoji": "📄",
    "text": "working 6 hours straight on a final paper without saving right before your laptop blue-screens",
    "id": "r178"
  },
  {
    "pack": "modern",
    "emoji": "📺",
    "text": "accidentally casting your incognito browser tab to the family 65-inch OLED TV during Sunday dinner",
    "id": "r179"
  },
  {
    "pack": "modern",
    "emoji": "🚽",
    "text": "dropping your brand-new unbacked-up phone straight into a festival porta-potty",
    "id": "r180"
  },
  {
    "pack": "modern",
    "emoji": "📧",
    "text": "sending a nude to the family WhatsApp group and watching grandma react with a thumbs-up",
    "id": "r181"
  },
  {
    "pack": "modern",
    "emoji": "💸",
    "text": "Venmo-ing $1,200 rent money to the wrong handle and getting instantly blocked",
    "id": "r182"
  },
  {
    "pack": "modern",
    "emoji": "🔐",
    "text": "getting permanently locked out of your 10-year-old Google account with every photo inside",
    "id": "r183"
  },
  {
    "pack": "modern",
    "emoji": "📉",
    "text": "putting your life savings into a crypto coin that rug-pulls 14 minutes later",
    "id": "r184"
  },
  {
    "pack": "modern",
    "emoji": "🏠",
    "text": "having your roommate move out overnight owing 3 months of utilities and stealing the Wi-Fi router",
    "id": "r185"
  },
  {
    "pack": "modern",
    "emoji": "💼",
    "text": "getting laid off via a pre-recorded 90-second video while the CEO announces record profits",
    "id": "r186"
  },
  {
    "pack": "modern",
    "emoji": "🕵️",
    "text": "finding a hidden spy camera disguised as a USB charger inside your Airbnb bathroom",
    "id": "r187"
  },
  {
    "pack": "modern",
    "emoji": "🦠",
    "text": "getting hit by ransomware that encrypts your thesis the night before it's due",
    "id": "r188"
  },
  {
    "pack": "modern",
    "emoji": "💳",
    "text": "having identity thieves max out seven credit cards in your name and tank your score to 390",
    "id": "r189"
  },
  {
    "pack": "modern",
    "emoji": "📹",
    "text": "getting emailed by a webcam blackmailer who attaches a sample clip to prove they aren't bluffing",
    "id": "r190"
  },
  {
    "pack": "modern",
    "emoji": "🏦",
    "text": "having your bank freeze all your accounts over a 'compliance error' while stranded abroad with $11",
    "id": "r191"
  },
  {
    "pack": "modern",
    "emoji": "💸",
    "text": "losing your $50,000 house down payment to a spoofed wire-transfer email on closing day",
    "id": "r192"
  },
  {
    "pack": "modern",
    "emoji": "🏥",
    "text": "getting slapped with a $250,000 hospital bill because the anesthesiologist was 'out of network'",
    "id": "r193"
  },
  {
    "pack": "modern",
    "emoji": "🔊",
    "text": "having a video auto-play at 100% volume in a dead-quiet waiting room while you panic-mash volume UP",
    "id": "r194"
  },
  {
    "pack": "modern",
    "emoji": "🎮",
    "text": "spending 2 hours installing a 120GB game only for it to demand a 95GB day-one patch",
    "id": "r195"
  },
  {
    "pack": "modern",
    "emoji": "💬",
    "text": "sending a voice memo of you aggressively trashing your roommate—directly to your roommate",
    "id": "r196"
  },
  {
    "pack": "modern",
    "emoji": "💻",
    "text": "forgetting to close your 'weird fetishes' browser tab before sharing your screen in a team meeting",
    "id": "r197"
  },
  {
    "pack": "modern",
    "emoji": "☕",
    "text": "accidentally tipping $500 on a $7 iced latte because the iPad glitched and being too awkward to ask for a refund",
    "id": "r198"
  },
  {
    "pack": "modern",
    "emoji": "📱",
    "text": "having your ex log into your Instagram and post fake screenshots to your story for 4 hours while you sleep",
    "id": "r199"
  },
  {
    "pack": "modern",
    "emoji": "🎮",
    "text": "watching your little cousin overwrite your 400-hour Elden Ring save with a level 1 character named 'poop'",
    "id": "r200"
  },
  {
    "pack": "modern",
    "emoji": "₿",
    "text": "calculating that the Bitcoin you sold in 2013 for $200 of weed would be worth $9 million today",
    "id": "r201"
  },
  {
    "pack": "modern",
    "emoji": "🏦",
    "text": "having payroll overpay you for 6 months and then demand all $14,000 back in 30 days",
    "id": "r202"
  },
  {
    "pack": "modern",
    "emoji": "📉",
    "text": "getting margin-called on a leveraged trade and waking up owing your broker $65,000 you don't have",
    "id": "r203"
  },
  {
    "pack": "modern",
    "emoji": "🗑️",
    "text": "throwing away an old hard drive with 500 Bitcoin and being banned by the city from digging up the landfill",
    "id": "r204"
  }
];

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
