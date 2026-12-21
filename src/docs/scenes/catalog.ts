import { scenes } from "./layouts";

/** Scenes for every component. Words are [title, text, button]; layouts without a text or button leave it empty. */
export const SCENES = {
  KoiPond: scenes({
    hero: ["Slow down for a minute", "Short guided breaks for busy days.", "Start free"],
    card: ["Tea garden", "Open today until 6 pm", "Reserve a table"],
    own: ["BreathingTimer", "Breathing timer"],
  }),
  Fireflies: scenes({
    hero: ["Stay for the dark", "Campsites far from city lights.", "Find a site"],
    card: ["Night sounds", "Playlist, 48 minutes", "Play"],
    own: ["EventInvite", "Event invite"],
  }),
  MatrixRain: scenes({
    hero: ["Your files, unreadable", "Encrypted file sharing for teams.", "Get started"],
    card: ["Intro to cryptography", "8 lessons, starts Monday", "Join the course"],
    own: ["NotFound", "404 page"],
  }),
  Confetti: scenes({
    hero: ["We just turned five", "Thank you for being here.", "Celebrate"],
    card: ["Level 10 reached", "You unlocked a new badge", "Claim badge"],
    own: ["OrderPlaced", "Order placed"],
  }),
  SnowDrift: scenes({
    hero: ["First snow is here", "Lifts open Saturday at 8 am.", "Buy a pass"],
    card: ["Cabin in the pines", "Sleeps four, wood stove", "Check dates"],
    own: ["WinterShop", "Winter shop"],
  }),
  DragonCursor: scenes({
    hero: ["Wake the dragon", "An open-world adventure.", "Watch the trailer"],
    card: ["The green wyrm", "Boss fight, level 42", "Accept the hunt"],
    own: ["GameMenu", "Game menu"],
  }),
  AntColony: scenes({
    hero: ["Many hands, one plan", "Task planning for large teams.", "Try it free"],
    card: ["Ant farm starter kit", "For ages 8 and up", "Add to cart"],
    own: ["ExhibitLabel", "Museum label", ["Leafcutter ants", "No ant is in charge. Each one follows the scent others leave behind.", "Hear the story"]],
  }),
  AuroraBorealis: scenes({
    hero: ["Chase the northern lights", "Small group tours from Tromsø.", "See winter dates"],
    card: ["Glass cabin by the lake", "Sleeps two, heated roof", "Check dates"],
    own: ["Weather", "Aurora forecast", ["Kp 6", "Strong aurora after 10 pm", "Set an alert"]],
  }),
  BlackHole: scenes({
    hero: ["Past the event horizon", "A film about the edge of space.", "Watch the trailer"],
    card: ["How black holes bend light", "Lecture, 40 minutes", "Watch now"],
    own: ["ArticleHeader", "Article header", ["What happens at the edge", "By Lena Ortiz, 9 minute read", ""]],
    split: true,
  }),
  Boids: scenes({
    hero: ["Move as one", "Fleet tracking for delivery teams.", "Book a demo"],
    card: ["Starling watch", "Meet at the pier, 5 pm", "Join the walk"],
    own: ["ArticleHeader", "Article header", ["How starlings turn together", "By Mara Ellis, 6 minute read", ""]],
  }),
  BubbleUniverse: scenes({
    hero: ["Bath time, but better", "Gentle soaps for small hands.", "Shop the set"],
    card: ["Bubble party kit", "Makes 500 bubbles", "Add to cart"],
    own: ["Newsletter", "Newsletter", ["Fresh soap every month", "One new scent in your inbox, then at your door.", "Sign up"]],
  }),
  ButterflySwarm: scenes({
    hero: ["Plant it and they come", "Seed mixes for wild gardens.", "Browse seeds"],
    card: ["Butterfly house", "Open daily, 10 to 5", "Buy tickets"],
    own: ["Newsletter", "Garden newsletter", ["What to plant this week", "Short notes from a wildlife garden.", "Subscribe"]],
  }),
  Candle: scenes({
    hero: ["Light the evening", "Hand-poured candles in six scents.", "Shop candles"],
    card: ["Candlelight dinner", "Fridays, four courses", "Book a table"],
    own: ["BookCover", "Book cover", ["The Long Evening", "A novel by Clara Voss", ""]],
    split: true,
  }),
  Cat: scenes({
    hero: ["Someone needs a sofa", "Meet cats waiting for a home.", "See the cats"],
    card: ["Miso, 4 years old", "Quiet, likes warm laps", "Meet Miso"],
    own: ["EmptyState", "Empty inbox", ["Nothing new", "Your inbox is as calm as this cat.", "Write a message"]],
    split: true,
  }),
  CloudSea: scenes({
    hero: ["Fly above the weather", "Direct routes to 40 cities.", "Search flights"],
    card: ["Sunrise balloon ride", "Two hours, breakfast included", "Book a seat"],
    own: ["LoginForm", "Sign-in page", ["Welcome aboard", "", "Sign in"]],
  }),
  CrystalGrowth: scenes({
    hero: ["No two are the same", "Made-to-order winter jewelry.", "Design yours"],
    card: ["Snowflake pendant", "Recycled silver", "View details"],
    own: ["LoadingScreen", "Loading screen", ["Growing your design", "This takes about ten seconds", ""]],
    split: true,
  }),
  Dandelion: scenes({
    hero: ["Let it go", "A journal that clears each night.", "Start writing"],
    card: ["Wildflower tea", "Dandelion and honey", "Add to cart"],
    own: ["Message", "Make a wish", ["Make a wish", "Blow the seeds away, then write it down.", "Write my wish"]],
  }),
  DiffusionAggregation: scenes({
    hero: ["Grown, not drawn", "Generative prints, one of each.", "See the prints"],
    card: ["Coral study no. 12", "Print, 50 by 70 cm", "View print"],
    own: ["ArticleHeader", "Article header", ["Why coral branches", "By Idris Cole, 8 minute read", ""]],
    split: true,
  }),
  Eye: scenes({
    hero: ["See what others miss", "Eye exams at a time that suits you.", "Book an exam"],
    card: ["Portrait course", "Learn to paint a living eye", "View lessons"],
    own: ["BookCover", "Thriller cover", ["The Watcher", "A novel by Nora Vance", ""]],
    split: true,
  }),
  Ferrofluid: scenes({
    hero: ["Feel the pull", "Desk objects with a magnetic core.", "See the collection"],
    card: ["Magnetic desk toy", "Glass, steel and ferrofluid", "Add to cart"],
    own: ["ProductPage", "Product page", ["Lodestone", "A sealed bottle of liquid that follows any magnet. $85", "Add to bag"]],
    split: true,
  }),
  FireEffect: scenes({
    hero: ["Cooked over open fire", "Dinner from Wednesday to Sunday.", "Book a table"],
    card: ["Ember hot sauce", "Smoked chili, very hot", "Add to cart"],
    own: ["GrillMenu", "Grill menu", ["From the grill", "", ""]],
  }),
  Fireworks: scenes({
    hero: ["See you at midnight", "Live music and fireworks by the river.", "Get tickets"],
    card: ["Rooftop view", "Two seats left", "Reserve"],
    own: ["Countdown", "New year countdown", ["New year starts in", "", "Join the party"]],
  }),
  FlowField: scenes({
    hero: ["Find your flow", "Focus music for deep work.", "Start listening"],
    card: ["Current", "Generative print, edition of 20", "View print"],
    own: ["MusicPlayer", "Music player", ["Slow Current", "Ana Reyes", ""]],
  }),
  FluidSimulation: scenes({
    hero: ["Color that moves", "Ink and pigment for print studios.", "See the range"],
    card: ["Marbling workshop", "Saturday, all materials included", "Join in"],
    own: ["MusicPlayer", "Music player", ["Ink in Water", "The Quiet Hours", ""]],
  }),
  GalaxySpiral: scenes({
    hero: ["A map of the Milky Way", "Explore two billion stars.", "Open the map"],
    card: ["Backyard telescope", "For your first look at Saturn", "View details"],
    own: ["ExhibitLabel", "Planetarium label", ["Spiral galaxy", "Its arms are waves of new stars, sweeping around a bright core.", "Hear the story"]],
    split: true,
  }),
  GameOfLife: scenes({
    hero: ["Simple rules, wild results", "A weekend course in simulation.", "Start learning"],
    card: ["Glider", "A pattern that walks forever", "Open pattern"],
    own: ["Lesson", "Coding lesson", ["Draw a line of cells", "Drag across the board, then watch what survives.", "Next step"]],
  }),
  GrassField: scenes({
    hero: ["Room to run", "Trail shoes for soft ground.", "Shop trail"],
    card: ["Meadow picnic", "Basket for two, blanket included", "Order a basket"],
    own: ["SiteFooter", "Site footer", ["Longmeadow Farm", "Open every day from 9 to 5", ""]],
  }),
  Hummingbird: scenes({
    hero: ["Small wings, long journeys", "Help map this year's migration.", "Report a sighting"],
    card: ["Trumpet vine", "Loved by hummingbirds", "Add to cart"],
    own: ["EmptyState", "No sightings yet", ["No sightings yet", "Stay still for a moment. One may visit.", "Add a sighting"]],
  }),
  IncenseSmoke: scenes({
    hero: ["Breathe out", "Evening yoga, all levels.", "See the schedule"],
    card: ["Tea ceremony", "One hour, for two", "Book a table"],
    own: ["ProductPage", "Product page", ["Hinoki incense", "Forty sticks of Japanese cypress. $14", "Add to bag"]],
    split: true,
  }),
  InkMountains: scenes({
    hero: ["Walk the old road", "Eight days on foot through the hills.", "See the route"],
    card: ["Ink painting class", "Brush and paper provided", "Book a place"],
    own: ["Message", "Poem page", ["The mountain waits, and so does the mist", "From a pocket book of short poems", "Read the next"]],
    light: true,
  }),
  IvyGrowth: scenes({
    hero: ["Old walls, new rooms", "A garden hotel in a former mill.", "Check rooms"],
    card: ["English ivy", "Grows well in shade", "Add to cart"],
    own: ["SiteFooter", "Site footer", ["The Garden Hotel", "Breakfast in the courtyard from 8", ""]],
  }),
  Jellyfish: scenes({
    hero: ["Drift off", "Sleep stories from the deep sea.", "Try tonight"],
    card: ["Moon jelly lamp", "Three brightness levels", "Add to cart"],
    own: ["ExhibitLabel", "Aquarium label", ["Moon jelly", "It has no brain and no heart, and has drifted the seas for ages.", "Hear the story"]],
  }),
  Kaleidoscope: scenes({
    hero: ["Turn it again", "A festival of light and sound.", "See the lineup"],
    card: ["Glass kaleidoscope", "Brass body, made by hand", "Add to cart"],
    own: ["MusicPlayer", "Music player", ["Shards", "Prism Club", ""]],
  }),
  KelpForest: scenes({
    hero: ["Dive in", "Guided dives for all levels.", "Find a dive"],
    card: ["Kelp forest snorkel", "Three hours, gear included", "Book a spot"],
    own: ["ExhibitLabel", "Aquarium label", ["Giant kelp", "These stalks can grow taller than a house and shelter whole schools of fish.", "Hear the story"]],
  }),
  Komorebi: scenes({
    hero: ["Work in better light", "Studios with tall windows.", "Tour a studio"],
    card: ["Linen curtains", "Soft, sheer, three sizes", "View details"],
    own: ["Clock", "Morning clock", ["07:40", "Good morning. Clear until noon.", ""]],
    light: true,
  }),
  Lightning: scenes({
    hero: ["Power through the storm", "Backup batteries for your home.", "Get a quote"],
    card: ["Storm chaser jacket", "Waterproof, wind tested", "View details"],
    own: ["Weather", "Storm alert", ["18°", "Thunderstorm, stay inside", "See the radar"]],
  }),
  MagneticField: scenes({
    hero: ["Opposites attract", "Physics kits for curious kids.", "Shop the kits"],
    card: ["Compass repair", "Ready in two days", "Book a repair"],
    own: ["Lesson", "Physics lesson", ["Bend the lines", "Drag one pole toward the other.", "I see it"]],
  }),
  Mandala: scenes({
    hero: ["Return to center", "Group meditation, every morning.", "Join a session"],
    card: ["Wall print", "Signed, 50 by 50 cm", "Add to cart"],
    own: ["BookCover", "Coloring book", ["Slow Circles", "60 patterns to color in", ""]],
    split: true,
  }),
  Metaballs: scenes({
    hero: ["Soft shapes, bright rooms", "Lamps with a mind of their own.", "See the lamps"],
    card: ["Retro lava lamp", "Warm wax, slow bubbles", "Add to cart"],
    own: ["LoadingScreen", "Loading screen", ["Warming up", "Your room will be ready soon", ""]],
  }),
  MoonlitSea: scenes({
    hero: ["Sleep by the water", "Six rooms above the bay.", "Check dates"],
    card: ["Night sailing", "Leaves the harbor at 9 pm", "Book a seat"],
    own: ["Clock", "Night clock", ["23:48", "High tide in two hours", ""]],
  }),
  Moths: scenes({
    hero: ["Leave a light on", "Stories for people who stay up late.", "Read tonight"],
    card: ["Porch lamp", "Warm light, metal shade", "Add to cart"],
    own: ["BookCover", "Book cover", ["Toward the Lamp", "Stories by Ellis Moor", ""]],
    split: true,
  }),
  NeuralWeb: scenes({
    hero: ["Connect every tool", "One place for all your team's data.", "Start free"],
    card: ["How neurons talk", "Course, 6 short videos", "Start watching"],
    own: ["Stats", "Network status", ["Network status", "All systems are running", ""]],
  }),
  NoiseGradient: scenes({
    hero: ["Launch something bright", "Simple pages for new ideas.", "Create a page"],
    card: ["Gradient pack", "24 wallpapers", "Download"],
    own: ["MusicPlayer", "Music player", ["Afterglow", "Soft Static", ""]],
  }),
  Octopus: scenes({
    hero: ["Eight arms, one inbox", "Handle every channel at once.", "Try it free"],
    card: ["Octopus plush", "Soft, 40 cm wide", "Add to cart"],
    own: ["EmptyState", "Error page", ["That did not work", "Our octopus dropped something. Please try again.", "Try again"]],
    split: true,
  }),
  OrigamiCranes: scenes({
    hero: ["Fold a little hope", "Send paper cranes to someone far away.", "Send a crane"],
    card: ["Origami paper", "100 sheets, 20 colors", "Add to cart"],
    own: ["ProfileHeader", "Profile page", ["Hana Mori", "Paper artist, Kanazawa", "Follow"]],
  }),
  Owl: scenes({
    hero: ["For night thinkers", "Notes that keep up with you after dark.", "Start writing"],
    card: ["Night walk", "Listen for owls with a guide", "Join the walk"],
    own: ["BookCover", "Children's book", ["Who Is Awake?", "Words and pictures by Tilly Frost", ""]],
    split: true,
  }),
  PaperLanterns: scenes({
    hero: ["Let the wishes rise", "Lantern festival by the lake.", "Get tickets"],
    card: ["Paper lantern set", "Pack of ten", "Add to cart"],
    own: ["Message", "Memory page", ["In loving memory", "Send up a light for someone you miss.", "Light a lantern"]],
  }),
  ParticleField: scenes({
    hero: ["See how it connects", "Analytics for product teams.", "Start free"],
    card: ["Data basics", "Course, 5 lessons", "Start the course"],
    own: ["LoginForm", "Sign-in page", ["Welcome back", "", "Sign in"]],
  }),
  PendulaWave: scenes({
    hero: ["Drawn by gravity", "Pendulum drawings, made to order.", "See the drawings"],
    card: ["Drawing machine", "Wooden kit, no glue needed", "Add to cart"],
    own: ["ArticleHeader", "Article header", ["The pendulum that draws", "By Ruth Adler, 5 minute read", ""]],
  }),
  Rain: scenes({
    hero: ["Stay in tonight", "Films for a rainy evening.", "Browse films"],
    card: ["Rain jacket", "Light, packs into its pocket", "View details"],
    own: ["Weather", "Weather app", ["11°", "Heavy rain until midnight", "See the week"]],
  }),
  ReactionDiffusion: scenes({
    hero: ["Patterns from nature", "Textiles printed from living systems.", "See the fabrics"],
    card: ["Maze print scarf", "Silk, 90 by 90 cm", "View details"],
    own: ["LoadingScreen", "Loading screen", ["Growing your pattern", "Every result is different", ""]],
  }),
  SakuraBlossom: scenes({
    hero: ["Spring in Kyoto", "Seven days among the blossoms.", "See the trip"],
    card: ["Cherry blossom tea", "New this season", "Add to cart"],
    own: ["ProductPage", "Product page", ["Sakura tea", "Green tea with salted cherry blossoms. $18", "Add to bag"]],
  }),
  SandSimulation: scenes({
    hero: ["Shaped by wind", "Desert camps under open sky.", "Find a camp"],
    card: ["Sand art kit", "Five colors, glass frame", "Add to cart"],
    own: ["ArticleHeader", "Article header", ["How a dune is built", "By Omar Said, 7 minute read", ""]],
  }),
  SeasonsTree: scenes({
    hero: ["Here all year round", "Tree care in every season.", "Book a visit"],
    card: ["Plant a maple", "We choose the spot with you", "Plant one"],
    own: ["SiteFooter", "Site footer", ["Oak Street School", "Growing together since 1962", ""]],
    split: true,
  }),
  SlimeMold: scenes({
    hero: ["The shortest way there", "Route planning for city transit.", "See a demo"],
    card: ["Slime mold culture", "Classroom kit for 12", "Order a kit"],
    own: ["Stats", "Route dashboard", ["City routes", "Paths update as demand shifts", ""]],
  }),
  Snail: scenes({
    hero: ["No rush", "A slow travel guide to small towns.", "Pick a town"],
    card: ["Garden shell planter", "Ceramic, 15 cm", "Add to cart"],
    own: ["EmptyState", "Queue is empty", ["All caught up", "Take it slow for a while.", "Add a task"]],
    split: true,
  }),
  SolarFlare: scenes({
    hero: ["Meet our star", "Live images of the sun, every day.", "Watch live"],
    card: ["Solar viewer glasses", "Pack of four", "Add to cart"],
    own: ["Weather", "Space weather", ["M2.1", "Solar flare, radio noise possible", "See the forecast"]],
    split: true,
  }),
  SpiderWeb: scenes({
    hero: ["Enter if you dare", "The old house opens at dusk.", "Get tickets"],
    card: ["Halloween party", "Costumes welcome", "Save my spot"],
    own: ["BookCover", "Horror cover", ["The Weaver", "A novel by Agnes Holt", ""]],
    split: true,
  }),
  Spirograph: scenes({
    hero: ["Loops of color", "A drawing toy for all ages.", "Start drawing"],
    card: ["Gear drawing set", "12 wheels, 3 pens", "Add to cart"],
    own: ["LoadingScreen", "Loading screen", ["Drawing your poster", "Nearly there", ""]],
    split: true,
  }),
  Starfield: scenes({
    hero: ["Look up", "Stargazing nights for beginners.", "Find a night"],
    card: ["Pocket star chart", "Works in both hemispheres", "Add to cart"],
    own: ["Countdown", "Launch countdown", ["Liftoff in", "", "Watch live"]],
  }),
  SunbeamDust: scenes({
    hero: ["A quiet place to read", "Our library is open until late.", "Plan a visit"],
    card: ["Reading chair", "Oak and wool", "View details"],
    own: ["Clock", "Afternoon clock", ["15:20", "Your next break is at four", ""]],
  }),
  Sunflowers: scenes({
    hero: ["Follow the sun", "Pick your own flowers this weekend.", "Plan a visit"],
    card: ["Sunflower seeds", "Grows up to 2 meters", "Add to cart"],
    own: ["Newsletter", "Farm newsletter", ["News from the field", "What is in bloom, every Friday.", "Subscribe"]],
  }),
  TidePool: scenes({
    hero: ["Look closer", "Guided walks along the shore.", "Join a walk"],
    card: ["Tide table", "Low tide at 6:12 am", "See the week"],
    own: ["ExhibitLabel", "Aquarium label", ["Sea anemone", "It looks like a flower, but it is an animal waiting for lunch.", "Hear the story"]],
  }),
  TornadoVortex: scenes({
    hero: ["Know before it hits", "Storm warnings for your street.", "Set an alert"],
    card: ["Storm season", "Documentary, 3 episodes", "Watch now"],
    own: ["Weather", "Storm alert", ["24°", "Tornado watch until 8 pm", "See the radar"]],
    split: true,
  }),
  VoronoiCells: scenes({
    hero: ["Every piece fits", "Floor plans that use all the space.", "Plan a room"],
    card: ["Mosaic tile set", "Covers one square meter", "Add to cart"],
    own: ["LoginForm", "Sign-in page", ["Sign in to your studio", "", "Sign in"]],
  }),
  WatercolorBloom: scenes({
    hero: ["Paint without a plan", "Watercolor classes for beginners.", "Join a class"],
    card: ["Watercolor set", "18 colors, one brush", "Add to cart"],
    own: ["ProductPage", "Product page", ["Travel paint box", "Twelve half pans in a pocket tin. $32", "Add to bag"]],
  }),
  WaveInterference: scenes({
    hero: ["Hear the difference", "Rooms tuned for better sound.", "Tune my room"],
    card: ["Ripple tank", "Classroom kit with two sources", "Order a kit"],
    own: ["Lesson", "Physics lesson", ["Where is the water still?", "Two waves can cancel out. Find a calm line between the sources.", "I found one"]],
  }),
  WindowRain: scenes({
    hero: ["Rainy day records", "Vinyl, coffee and a warm seat.", "Visit the shop"],
    card: ["Hot chocolate", "Dark, with sea salt", "Order ahead"],
    own: ["Weather", "Weather app", ["9°", "Light rain in the city", "See the week"]],
  }),
};
