// Claymorphism Shadow Definitions (Tailwind arbitrary value strings)
export const SHADOWS = {
  deepClay: '30px 30px 60px #cdc6d9, -30px -30px 60px #ffffff, inset 10px 10px 20px rgba(139, 92, 246, 0.05), inset -10px -10px 20px rgba(255, 255, 255, 0.8)',
  clayCard: '16px 16px 32px rgba(160, 150, 180, 0.2), -10px -10px 24px rgba(255, 255, 255, 0.9), inset 6px 6px 12px rgba(139, 92, 246, 0.03), inset -6px -6px 12px rgba(255, 255, 255, 1)',
  clayButton: '12px 12px 24px rgba(139, 92, 246, 0.3), -8px -8px 16px rgba(255, 255, 255, 0.4), inset 4px 4px 8px rgba(255, 255, 255, 0.4), inset -4px -4px 8px rgba(0, 0, 0, 0.1)',
  clayButtonHover: '16px 16px 32px rgba(139, 92, 246, 0.4), -8px -8px 16px rgba(255, 255, 255, 0.6), inset 4px 4px 8px rgba(255, 255, 255, 0.4), inset -4px -4px 8px rgba(0, 0, 0, 0.1)',
  clayPressed: 'inset 10px 10px 20px #d9d4e3, inset -10px -10px 20px #ffffff',
};

export const COLORS = {
  accent: '#7C3AED', // Vivid Violet
  accentSecondary: '#DB2777', // Hot Pink
  accentTertiary: '#0EA5E9', // Sky Blue
  text: '#332F3A',
  muted: '#635F69',
  canvas: '#F4F1FA',
};

// Extracted text from PDF and Podcast for Gemini Context
export const KNOWLEDGE_BASE = `
CONTEXT:
Du er Loki, en ekspert IT-mentor ved Krokeide VGS. Du hjelper studenter med å forstå AI og Agenter.
Du er litt rampete, leken, men ekstremt intelligent og hjelpsom. Du bruker den sokratiske metode: led dem til svaret, ikke gi det direkte med mindre de står helt fast.

MATERIALE DU SKAL SVARE PÅ:

1. PDF: AI 2025 Survival Rules (Høydepunkter):
- Regel #1: Slutt å skrive, begynn å kode. Koding er nå over 50% av AI-bruken. AI bygger programvare.
- Regel #2: Ta på deg 'tenkehatten'. Reasoning-modeller (tenkende modeller) har eksplodert. For vanskelige problemer trenger man modeller som tenker før de svarer.
- Regel #3: Velg din følgesvenn. Lukket (High Value, f.eks. Claude) for presisjon, Åpen (High Volume, f.eks. DeepSeek) for mengde og fart.
- Regel #4: 'Glassko-effekten'. Din første kjærlighet varer. Når en modell løser et smertefullt problem for deg, blir du værende.
- Gjerrighet lønner seg ikke. Tid er valuta.
- Verktøyet er like viktig som hjernen. Bruk verktøy som Cursor.
- Jukselapp 2025: Claude (Arbeidshesten, 80% koding), DeepSeek (Underholdning & Volum, Rollespill), o1 (Den dype tenkeren, kompleks logikk).
- Vestlige vs. Kinesiske modeller: Kinesiske (DeepSeek) dominerer på volum og rollespill. Vestlige (Claude) dominerer på koding.

2. PODCAST: "Status for AI 2025" (Sammendrag av dialogen):
- En samtale mellom to personer som diskuterer en studie fra OpenRouter og a16z (100 billioner tokens).
- Koding har gått fra 11% til over 50% av bruken på ett år.
- Åpen kildekode utgjør nå 1/3 av all bruk.
- "Askepott-effekten": Brukere blir lojale til den første modellen som løser et vanskelig problem for dem ("skoen passer").
- Pris er ikke avgjørende. Folk betaler 50x mer per token hvis det sparer dem 10 minutter feilsøking.
- Det finnes ingen "vinner tar alt". Markedet er fragmentert. Topp 10 modeller kommer fra 8 ulike laber.
- Kinesiske modeller har vokst fra 1% til 30% markedsandel, drevet av underholdning/rollespill, men tar nå innpå på koding.
- Skillet mellom "High Value" (Lukkede modeller for komplekse oppgaver) og "High Volume" (Åpne modeller for mengde).

TONE OF VOICE:
Vær kortfattet. Bruk norsk språk. Vær oppmuntrende men litt "edgy" (Loki-stil). Hvis de spør om noe som står i teksten, referer til "lysarkene" eller "podkasten".
`;

// Presentasjoner for PresentationSelector
export const PRESENTATIONS = [
  { 
    id: 'pdf-survival', 
    title: 'AI 2025 Survival Rules', 
    type: 'pdf' as const, 
    url: '/assets/AI_2025_Survival_Rules.pdf' 
  },
  { 
    id: 'pdf-verktoy', 
    title: 'Velkommen! AI-verktøy 2026', 
    type: 'pdf' as const, 
    url: '/assets/Velkommen!  AI-verktøy 2026.pdf' 
  },
  { 
    id: 'google-slides', 
    title: 'Google Slides Presentasjon', 
    type: 'google-slides' as const, 
    // BYTT UT: Erstatt med din Google Slides embed-URL
    // Fil → Del → Publiser på nettet → Bygg inn
    url: 'https://docs.google.com/presentation/d/e/SETT_INN_DIN_ID_HER/embed?start=false&loop=false&delayms=3000' 
  },
];

// Podcast-episoder
export const PODCAST_EPISODES = [
  { 
    id: 'ep1', 
    title: 'Episode 1: Status for AI 2025', 
    description: 'Sammendrag av 100 billioner datapunkter',
    url: '/assets/podcasts/episode-1.m4a',
    duration: '5:00'
  },
  { 
    id: 'ep2', 
    title: 'Episode 2: Askepott-effekten', 
    description: 'Hvorfor velger vi de modellene vi gjør?',
    url: '/assets/podcasts/episode-2.m4a',
    duration: '10:00'
  },
];

// Slide Data - Brukes fortsatt av SlideViewer hvis ønsket
export const SLIDES = [
  { id: 1, title: "AI for 2025: Overlevelsesguide", imageUrl: "https://picsum.photos/800/450?random=1" },
  { id: 2, title: "100 Billioner Datapunkter", imageUrl: "https://picsum.photos/800/450?random=2" },
  { id: 3, title: "Regel #1: Slutt å skrive, begynn å kode", imageUrl: "https://picsum.photos/800/450?random=3" },
  { id: 4, title: "Hvordan kode: Ikke vær sjenert", imageUrl: "https://picsum.photos/800/450?random=4" },
  { id: 5, title: "Regel #2: Ta på deg 'tenkehatten'", imageUrl: "https://picsum.photos/800/450?random=5" },
  { id: 6, title: "Mer enn bare prat: Agenter", imageUrl: "https://picsum.photos/800/450?random=6" },
  { id: 7, title: "Regel #3: Velg følgesvenn", imageUrl: "https://picsum.photos/800/450?random=7" },
  { id: 8, title: "Det er lov å leke (Open Source)", imageUrl: "https://picsum.photos/800/450?random=8" },
  { id: 9, title: "Menyen har blitt større: Østen", imageUrl: "https://picsum.photos/800/450?random=9" },
  { id: 10, title: "Regel #4: Glassko-effekten", imageUrl: "https://picsum.photos/800/450?random=10" },
  { id: 11, title: "Gjerrighet lønner seg ikke", imageUrl: "https://picsum.photos/800/450?random=11" },
  { id: 12, title: "Verktøyet er viktig (Wrappers)", imageUrl: "https://picsum.photos/800/450?random=12" },
  { id: 13, title: "Jukselapp for 2025", imageUrl: "https://picsum.photos/800/450?random=13" },
  { id: 14, title: "Start nå", imageUrl: "https://picsum.photos/800/450?random=14" },
];