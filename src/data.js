// Open source PRs, grouped by org. state: 'merged' | 'open' | 'closed'
export const oss = [
  { org: 'Apache Hudi (hudi-rs)', note: 'GSoC 2027 secondary target', prs: [
    { title: 'fix(core): reject single-value filters without exactly one value', url: 'https://github.com/apache/hudi-rs/pull/1194', state: 'merged' },
    { title: 'perf(core): filter HFile records by key in place in decode_window', url: 'https://github.com/apache/hudi-rs/pull/1205', state: 'merged' },
    { title: 'build(core): build hudi-core at the default recursion limit', url: 'https://github.com/apache/hudi-rs/pull/1206', state: 'merged' },
  ]},
  { org: 'Sugar Labs', note: 'GSoC 2027 main target (GTK4 port)', prs: [
    { title: 'Fix ConnectionWatcher’s D-Bus error handler signature (sugar)', url: 'https://github.com/sugarlabs/sugar/pull/1146', state: 'merged' },
    { title: 'Fix opening a link from the terminal (terminal-activity)', url: 'https://github.com/sugarlabs/terminal-activity/pull/62', state: 'merged' },
    { title: 'Fix conversion and saving on Python 3.12 (convert)', url: 'https://github.com/sugarlabs/convert/pull/36', state: 'open' },
    { title: 'Fix editing chart values on Python 3.12 (AnalyzeJournal)', url: 'https://github.com/sugarlabs/AnalyzeJournal/pull/15', state: 'open' },
    { title: 'Fix shared games and robot turns crashing with NameError (paths)', url: 'https://github.com/sugarlabs/paths/pull/11', state: 'open' },
    { title: 'Import GLib for the school server cookie (browse-activity)', url: 'https://github.com/sugarlabs/browse-activity/pull/142', state: 'open' },
    { title: 'speech: fix say_selected_text crashing with NameError (GTK4 toolkit)', url: 'https://github.com/sugarlabs/sugar-toolkit-gtk4/pull/43', state: 'open' },
  ]},
  { org: 'OpenTelemetry', note: 'Go SDK, contrib, eBPF instrumentation', prs: [
    { title: 'sdk/resource: document detector order and the attributes options', url: 'https://github.com/open-telemetry/opentelemetry-go/pull/9743', state: 'merged' },
    { title: 'Add READMEs for bridges, processors and propagators modules', url: 'https://github.com/open-telemetry/opentelemetry-go-contrib/pull/10527', state: 'merged' },
    { title: 'Add READMEs for instrumentation, detector and exporter modules', url: 'https://github.com/open-telemetry/opentelemetry-go-contrib/pull/10528', state: 'merged' },
    { title: 'Document GlobAttr construction, unset state and text parsing', url: 'https://github.com/open-telemetry/opentelemetry-ebpf-instrumentation/pull/4472', state: 'merged' },
    { title: 'Document RegexpAttr construction, unset state and text parsing', url: 'https://github.com/open-telemetry/opentelemetry-ebpf-instrumentation/pull/4473', state: 'merged' },
    { title: 'Fix Kafka parser source links', url: 'https://github.com/open-telemetry/opentelemetry-ebpf-instrumentation/pull/4469', state: 'merged' },
    { title: 'Close the JSON code block in the VS Code guide', url: 'https://github.com/open-telemetry/opentelemetry-ebpf-instrumentation/pull/4470', state: 'merged' },
    { title: 'Use the right pprof query parameters in the profiling guide', url: 'https://github.com/open-telemetry/opentelemetry-ebpf-instrumentation/pull/4471', state: 'merged' },
  ]},
  { org: 'CHAOSS GrimoireLab', note: 'GSoC org, perceval and sortinghat', prs: [
    { title: 'Add type hints to the perceval core modules', url: 'https://github.com/chaoss/grimoirelab-perceval/pull/927', state: 'open' },
    { title: 'Add type hints to sortinghat errors, utils and client', url: 'https://github.com/chaoss/grimoirelab-sortinghat/pull/1131', state: 'open' },
  ]},
  { org: 'Apache (other)', note: 'Apache infrastructure and projects', prs: [
    { title: 'Fix X-Fetch-Since backlog requests disconnecting the subscriber (pypubsub)', url: 'https://github.com/apache/infrastructure-pypubsub/pull/10', state: 'open' },
    { title: 'Keep the port in the OAuth redirect URL (selfserve-portal)', url: 'https://github.com/apache/infrastructure-selfserve-portal/pull/60', state: 'open' },
    { title: 'Report the Foal version 0.1.0 in the web UI (ponymail-foal)', url: 'https://github.com/apache/ponymail-foal/pull/366', state: 'open' },
    { title: 'Open the policy in Data Compliance from a policy chip (Gravitino)', url: 'https://github.com/apache/gravitino/pull/15665', state: 'open' },
  ]},
  { org: 'AOSSIE and others', note: 'DebateAI, ThruBox, bartrs', prs: [
    { title: 'Send signed-out users from matchmaking to /auth (DebateAI)', url: 'https://github.com/AOSSIE-Org/DebateAI/pull/840', state: 'open' },
    { title: 'Clamp negative Retry-After to 0 (ThruBox-Client)', url: 'https://github.com/AOSSIE-Org/ThruBox-Client/pull/94', state: 'open' },
    { title: 'Tidy linear response leaf fitting, fix constant-x intercept (bartrs)', url: 'https://github.com/pymc-devs/bartrs/pull/31', state: 'open' },
  ]},
]

export const links = {
  email: 'swastikdutt@gmail.com',
  github: 'https://github.com/Swastikkkkk',
  linkedin: 'https://www.linkedin.com/in/swastik-dutt-150b61280/',
  x: 'https://x.com/SwastikDutt',
}

// Add `img: '/moments/xyz.jpg'` to any stat to show a photo behind it.
export const stats = [
  { value: 13, label: 'Hackathon wins', sub: 'SIH 2025, Google CodeClash 2.0, ZS Campus Beats' },
  { value: 6, label: 'Products live', sub: 'iOS, web, AI and a Chrome extension' },
  { value: 3, label: 'Internships', sub: 'JPMorgan Chase, KPMG, NetNivaran' },
  { value: 9.24, decimals: 2, label: 'CGPA', sub: 'CS at Manipal University Jaipur' },
]

export const projects = [
  {
    name: 'NoBars',
    kind: 'iOS',
    year: '2026',
    built: { label: 'Zomato × Eternal Hackathon', note: 'Started at the hackathon, kept building after' },
    motif: 'mesh',
    img: '/work/nobars.jpg',
    desc: 'Offline mesh for iPhone. Messages, live location, SOS and voice or video calls hop from phone to phone with no internet and no server.',
    engineering:
      'Phones find each other over Bluetooth and peer-to-peer Wi-Fi with MultipeerConnectivity. Every packet carries a TTL and is re-broadcast to neighbours, with a seen-packet cache to drop loops, so messages reach people far outside the sender’s range. Messages sent with nobody nearby are stored and forwarded when a peer shows up.',
    stack: ['Swift', 'SwiftUI', 'MultipeerConnectivity', 'Live Activities'],
    live: 'https://swastikkkkk.github.io/NoBars/',
    code: 'https://github.com/Swastikkkkk/NoBars',
  },
  {
    name: 'ExplAInr',
    kind: 'Ed-tech',
    year: '2025',
    built: { label: 'CodeClash 2.0 at Google Office, Gurugram', note: 'First place, 1,000+ teams', href: 'https://unstop.com/hackathons/codeclash-20-guru-gobind-singh-indraprastha-university-ggsipu-delhi-1492599' },
    motif: 'wave',
    img: '/work/lerno.jpg',
    desc: 'Type a concept and get a short animated explainer back, with a chat tutor next to the video for follow-up questions.',
    engineering:
      'An LLM plans the lesson as a storyboard, then writes narration and a deliberately simple Manim scene for each frame so it renders reliably. It runs on a free, keyless model by default, so no paid API is needed. FastAPI renders the scenes to video and uploads them to Firebase Storage.',
    stack: ['React', 'FastAPI', 'Manim', 'Pollinations', 'Firebase'],
    live: 'https://lerno-peach.vercel.app',
    code: 'https://github.com/Swastikkkkk/lerno',
  },
  {
    name: 'PrepNinja',
    kind: 'AI platform',
    year: '2026',
    built: { label: 'IIC 2.0 National Hackathon' },
    motif: 'score',
    img: '/work/prepninja.jpg',
    desc: 'Proctored AI mock interviews, coding rounds with a sandboxed code runner, and an ATS resume check, in one place.',
    engineering:
      'NVIDIA Nemotron writes role-specific questions, transcribes video answers and scores them on five axes. Coding problems keep only the test cases that the model’s own solution passes in a Judge0 sandbox. A per-topic skill score drives a weekly study plan, benchmarked against BKT and DKT on ASSISTments.',
    stack: ['React', 'Node', 'NVIDIA Nemotron', 'Judge0'],
    live: 'https://prepninja-tawny.vercel.app',
    code: 'https://github.com/Swastikkkkk/PrepNinja',
  },
  {
    name: 'SketchRacer',
    kind: 'Browser game',
    year: '2026',
    built: { label: 'Side project', note: 'Raced daily with friends' },
    motif: 'track',
    img: '/work/sketchracer.jpg',
    desc: 'An open-world driving game that runs in the browser. Draw any track with your finger and race it, or drive real F1 circuits at full scale.',
    engineering:
      'Three.js world with car physics, missions, a stunt park and a radio that writes its own music in the browser. A drawn loop is checked (closes up, no self-crossing, no corner too tight), then built into a real track with checkpoints and lap timing. Multiplayer rooms run on Cloudflare Durable Objects, up to 8 drivers, with a phone as the controller.',
    stack: ['Three.js', 'JavaScript', 'Cloudflare Workers', 'Supabase'],
    live: 'https://www.sketchracer.com',
    code: 'https://github.com/Swastikkkkk/sketchracer',
  },
  {
    name: 'JalNetra',
    kind: 'Disaster response',
    year: '2026',
    built: { label: 'Environmental Hacks by WeMakeDevs × AWS', href: 'https://www.wemakedevs.org/aws/env' },
    motif: 'river',
    img: '/work/jalnetra.jpg',
    desc: 'Flood early warning for Indian rivers. Predicts which villages the water reaches and calls the village head in Hindi, after a person approves.',
    engineering:
      'EventBridge runs a Lambda every 3 hours that checks 681 river points against GloFAS forecasts. When a river rises it works out which of 291 villages are hit and when. Bedrock drafts the advisory, a human approves it, and a Hindi voice call goes out. RDS keeps the call ledger; CloudFront and WAF sit in front.',
    stack: ['AWS Lambda', 'Bedrock', 'RDS', 'React', 'TypeScript'],
    live: 'https://d1oi8xa605dsj6.cloudfront.net',
    code: 'https://github.com/Swastikkkkk/jalnetra',
  },
  {
    name: 'Rackr',
    kind: 'Chrome extension',
    year: '2026',
    built: { label: 'Side project', note: 'Started as H&M sale filters, now flights only' },
    motif: 'wave',
    img: '/work/rackr.png',
    desc: 'Ask for the cheapest flight in plain words, by typing or by voice. Rackr checks every day across the months you pick and lists the cheapest dates.',
    engineering:
      'A Manifest V3 extension with a month-by-month price strip. Searches are parsed from plain language (“Delhi se Goa sabse sasta”) into routes, date ranges and price limits, then each day is checked and the cheapest dates are listed. Tapping a date opens Skyscanner’s live search for it. Presets are saved locally, and nothing is sent to a server.',
    stack: ['Manifest V3', 'JavaScript', 'Skyscanner'],
    live: 'https://rackr-flights.vercel.app/',
    code: 'https://github.com/Swastikkkkk/rackr',
  },
]

export const more = [
  { name: 'SelfGraph Finance', img: '/work/selfgraph-finance.jpg',desc: 'Research SEC filings with a graph you can check. Every number links to the filing page it came from.', href: 'https://selfgraph-finance.vercel.app' },
  { name: 'ChatSnitch', img: '/work/chatsnitch.jpg',desc: 'Shows which of your Chrome extensions can read your ChatGPT, Claude and Gemini chats.', href: 'https://chatsnitch.vercel.app' },
  { name: 'Toss', img: '/work/toss.png',desc: 'Highlight text on your laptop, hold a key, and it lands on your phone. No app, no account.', href: 'https://toss-flame.vercel.app' },
  { name: 'Voiceback', desc: 'Mouth words without sound and your own voice comes out on the call. Runs on one laptop.', href: 'https://github.com/Swastikkkkk/voiceback' },
  { name: 'SelfGraph', desc: 'Fork of HydraDB’s SDK that turns unstructured text into a versioned knowledge graph.', href: 'https://github.com/Swastikkkkk/selfgraph' },
  { name: 'DisasterAR', desc: 'Offline AR evacuation that routes around hazards.', href: 'https://github.com/Swastikkkkk/disasterevac' },
  { name: 'Guardian', desc: 'Safe-route engine that scores streets from map, weather and camera data.', href: 'https://github.com/Swastikkkkk/guardian-backend' },
]

export const journey = [
  { year: '2023–2027', title: 'Manipal University Jaipur', detail: 'Computer Science · B.Tech · CGPA 9+', type: 'university' },
  { year: 'Summer 2024', title: 'NetNivaran', detail: 'Web Development Intern', type: 'work' },
  { year: 'Summer 2025', title: 'KPMG', detail: 'Academic Intern · Analytics', type: 'work' },
  { year: 'Summer 2026', title: 'JPMorgan Chase', detail: 'Software Development Intern · iOS Payments', type: 'work' },
  { year: 'Jan 2027', title: 'JPMorgan Chase', detail: 'Incoming Software Development Engineer', type: 'future' },
]
export const experience = [
  { org: 'JPMorgan Chase', role: 'Software Development Engineer', when: 'Incoming', note: 'Joining full time after graduation.' },
  { org: 'JPMorgan Chase', role: 'Software Development Intern, iOS Payments', when: '2026', note: 'Moved Storyboard and UIKit payment flows in the Chase app to SwiftUI with MVVM.' },
  { org: 'KPMG', role: 'Academic Intern, Housing Ministry analytics', when: '2025', note: 'React dashboard and Node pipelines that cut manual reporting by over 40%.' },
  { org: 'NetNivaran', role: 'Web Development Intern', when: '2024', note: 'Mobile-first rebuild with 60% faster load times.' },
]

export const winsCount = 13

export const wins = [
  {
    year: '2025',
    what: 'Smart India Hackathon',
    built: 'WaveWatch',
    note: 'A live civic hazard map for citizens and city teams. Came out on top of 68,000+ teams nationwide.',
  },
  {
    year: '2025',
    what: 'Google Codeclash 2.0',
    built: 'ExplAInr',
    note: 'Turns any concept into a narrated, animated lesson. First place at Google Gurugram, ahead of 1,000+ teams.',
  },
  {
    year: '2026',
    what: 'ZS Campus Beats',
    built: 'AI Builders track',
    note: 'Second runner-up, one of three podium spots.',
  },
  {
    year: '2025',
    what: 'IIC 2.0',
    built: 'InternSetu',
    note: 'Matching students to internships. Runner-up at the national round.',
  },
]
