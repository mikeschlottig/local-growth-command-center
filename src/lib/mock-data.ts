export interface ContentItem {
  id: string;
  title: string;
  description: string;
  type: 'Article' | 'Video' | 'Social' | 'Podcast';
  status: 'Published' | 'Scheduled' | 'Draft';
  date: string;
  aiMetadata?: {
    sourceContext: string;
    keywordFocus: string;
    sentiment: 'Positive' | 'Informative' | 'Urgent';
  };
}
export interface Competitor {
  name: string;
  score: number;
}
export interface KeywordMetric {
  term: string;
  rank: number;
  change: number;
}
export interface StoryboardItem {
  id: string;
  title: string;
  image: string;
  timestamp: string;
}
export interface HeatmapPoint {
  x: number;
  y: number;
  intensity: number;
  label: string;
}
export interface CommandInsight {
  id: string;
  text: string;
  type: 'success' | 'warning' | 'info';
  timestamp: string;
}
export const simulateApi = <T>(data: T, delay = 1000): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};
export const businessData = {
  name: "Apex Local Plumbing",
  address: "123 Pipe Lane, Seattle, WA 98101",
  phone: "(206) 555-0199",
  hook: "Emergency Plumbing Experts: We Fix What Others Can't, Guaranteed.",
  insights: [
    { id: 'in1', text: "Google Maps views up 22% in Ballard this week", type: 'success', timestamp: '2h ago' },
    { id: 'in2', text: "Competitor 'Rapid Rooter' launched new Water Heater ad", type: 'warning', timestamp: '5h ago' },
    { id: 'in3', text: "Semantic authority growing in Queen Anne district", type: 'info', timestamp: '1d ago' },
  ] as CommandInsight[],
  seo: {
    healthScore: 88,
    competitors: [
      { name: "Apex (You)", score: 88 },
      { name: "Rapid Rooter", score: 72 },
      { name: "City Wide Drains", score: 65 },
      { name: "Joe's Pipes", score: 42 },
    ],
    keywords: [
      { term: "Emergency Plumber Seattle", rank: 1, change: 0 },
      { term: "Drain Cleaning Capitol Hill", rank: 2, change: 1 },
      { term: "Water Heater Repair", rank: 4, change: -1 },
      { term: "Hydro Jetting Services", rank: 3, change: 2 },
      { term: "Pipe Burst Protection", rank: 5, change: 0 },
    ] as KeywordMetric[],
  },
  geoAuthority: {
    neighborhoods: ["Capitol Hill", "Ballard", "Fremont", "Queen Anne", "South Lake Union"],
    landmarks: ["Space Needle", "Pike Place Market", "Gas Works Park", "Chinatown-International District"],
    semanticTerms: ["Drain Cleaning", "Water Heater Repair", "Hydro Jetting", "Emergency Plumber Seattle"],
    heatmap: [
      { x: 30, y: 40, intensity: 0.9, label: "Capitol Hill" },
      { x: 70, y: 20, intensity: 0.8, label: "Ballard" },
      { x: 50, y: 55, intensity: 0.6, label: "Downtown" },
      { x: 20, y: 70, intensity: 0.4, label: "West Seattle" },
      { x: 80, y: 80, intensity: 0.7, label: "University District" },
    ] as HeatmapPoint[],
  },
  contentRoadmap: {
    month1: [
      { id: '1', title: "Preventing Winter Pipe Bursts", description: "A guide for Seattle homeowners to protect their plumbing in freezing temps.", type: 'Article', status: 'Published', date: 'Oct 12', aiMetadata: { sourceContext: "Local Weather Trends", keywordFocus: "Pipe Protection", sentiment: "Informative" } },
      { id: '2', title: "How to Reset Your Disposal", description: "Quick 30-second tip for common kitchen jams.", type: 'Video', status: 'Published', date: 'Oct 20', aiMetadata: { sourceContext: "Search Intent: Repair", keywordFocus: "Garbage Disposal", sentiment: "Positive" } },
    ] as ContentItem[],
    month2: [
      { id: '3', title: "The Truth About Chemical Drain Cleaners", description: "Why you should avoid them and what to use instead.", type: 'Article', status: 'Scheduled', date: 'Nov 05', aiMetadata: { sourceContext: "Health/Safety Compliance", keywordFocus: "Drain Cleaning", sentiment: "Urgent" } },
      { id: '4', title: "Landmark Spotlight: Pike Place", description: "Supporting our local vendors with free inspections.", type: 'Social', status: 'Scheduled', date: 'Nov 18', aiMetadata: { sourceContext: "GEO Proximity Analysis", keywordFocus: "Pike Place", sentiment: "Positive" } },
    ] as ContentItem[],
    month3: [
      { id: '5', title: "New Tech: Tankless Water Heaters", description: "Comparing efficiency vs traditional tanks.", type: 'Podcast', status: 'Draft', date: 'Dec 02', aiMetadata: { sourceContext: "Manufacturer Data", keywordFocus: "Tankless", sentiment: "Informative" } },
      { id: '6', title: "Holiday Season Maintenance", description: "Don't let a clogged sink ruin your Thanksgiving.", type: 'Video', status: 'Draft', date: 'Dec 15', aiMetadata: { sourceContext: "Seasonality Trends", keywordFocus: "Maintenance", sentiment: "Urgent" } },
    ] as ContentItem[],
  },
  media: {
    promoVideo: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000",
    podcastUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    assets: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1517644493876-7864565e3bf9?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
    ],
    storyboards: [
      { id: 'sb1', title: "The Emergency Call", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600", timestamp: "00:15" },
      { id: 'sb2', title: "Expert Assessment", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600", timestamp: "01:30" },
      { id: 'sb3', title: "High-Tech Solutions", image: "https://images.unsplash.com/photo-1517644493876-7864565e3bf9?auto=format&fit=crop&q=80&w=600", timestamp: "02:45" },
      { id: 'sb4', title: "Satisfied Homeowner", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600", timestamp: "03:20" },
    ] as StoryboardItem[]
  }
};